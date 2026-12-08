import "server-only";

import { unstable_cache } from "next/cache";

const NEWS_API_URL = "https://api.freenewsapi.io/v1";
const UPSTREAM_PAGE_SIZE = 10;
const DEFAULT_PAGE_SIZE = 5;
const HOME_NEWS_LIMIT = 6;
const MIN_REQUEST_INTERVAL_MS = 550;
const REQUEST_TIMEOUT_MS = 12000;

let rateLimitChain = Promise.resolve();
let nextAllowedRequestAt = 0;

function scheduleRateLimited(task) {
  const run = rateLimitChain.then(async () => {
    const waitMs = nextAllowedRequestAt - Date.now();
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    nextAllowedRequestAt = Date.now() + MIN_REQUEST_INTERVAL_MS;
    return task();
  });
  rateLimitChain = run.catch(() => {});
  return run;
}

async function fetchFreeNews(url, apiKey, retryOnRateLimit = true) {
  const response = await scheduleRateLimited(() =>
    fetch(url, {
      headers: { "x-api-key": apiKey },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }),
  );

  if (response.status === 429 && retryOnRateLimit) {
    await new Promise((resolve) => setTimeout(resolve, 1150));
    return fetchFreeNews(url, apiKey, false);
  }

  return response;
}

async function ensureSuccessfulResponse(response, requestName) {
  if (response.ok) return;

  const errorResult = await response.json().catch(() => null);
  const detail = typeof errorResult?.error === "string" ? `: ${errorResult.error}` : "";
  const error = new Error(`${requestName} failed with HTTP ${response.status}${detail}.`);
  error.status = response.status;
  throw error;
}

function getErrorMessage(error) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  try {
    return JSON.stringify(error) || "Unknown error.";
  } catch {
    return "Unknown error.";
  }
}

function safeHttpUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

const getCachedFeedChunk = unstable_cache(
  async (apiKey, feed, language, chunkOffset) => {
    const query = new URLSearchParams({
      order_by: "recent",
      offset: String(chunkOffset),
    });
    if (feed === "technology") {
      query.set("topic", "technology");
      query.set("language", language);
    } else {
      query.set("country", "MA");
    }

    const listResponse = await fetchFreeNews(`${NEWS_API_URL}/news?${query}`, apiKey);
    await ensureSuccessfulResponse(listResponse, "FreeNewsAPI news request");

    const listResult = await listResponse.json();
    if (!Array.isArray(listResult.data)) {
      throw new Error("FreeNewsAPI returned an invalid news list.");
    }

    const items = listResult.data
      .filter((item) => item?.uuid && item?.title)
      .map((item) => ({
        uuid: item.uuid,
        title: item.title,
        publisher: item.publisher || "",
        publishedAt: item.published_at || "",
      }));

    return {
      items,
      hasMore: Boolean(listResult.meta?.has_more),
    };
  },
  ["freenews-feed-chunk-v2"],
  { revalidate: 1800 },
);

const getCachedArticleDetails = unstable_cache(
  async (apiKey, uuid) => {
    const detailsUrl = new URL(`${NEWS_API_URL}/details`);
    detailsUrl.searchParams.set("uuid", uuid);
    const response = await fetchFreeNews(detailsUrl, apiKey);
    await ensureSuccessfulResponse(response, "FreeNewsAPI article request");

    const result = await response.json();
    if (!result.data?.title) {
      throw new Error("FreeNewsAPI returned invalid article details.");
    }

    return {
      thumbnail: safeHttpUrl(result.data.thumbnail),
      summary: result.data.incipit || null,
      url: safeHttpUrl(result.data.original_url),
    };
  },
  ["freenews-article-details-v2"],
  { revalidate: 21600 },
);

function emptyFeed(offset = 0, limit = DEFAULT_PAGE_SIZE) {
  return {
    articles: [],
    offset,
    limit,
    nextOffset: offset,
    hasMore: false,
    unavailable: true,
    imagesUnavailable: false,
    rateLimited: false,
  };
}

function formatPublishedDate(publishedAt, locale) {
  if (!publishedAt) return "";
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(locale || "fr", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return "";
  }
}

async function enrichArticlesWithDetails(apiKey, feedName, rawArticles, locale) {
  const articles = [];
  let imagesUnavailable = false;
  let rateLimited = false;

  for (let index = 0; index < rawArticles.length; index += 1) {
    const article = rawArticles[index];
    const dateLabel = formatPublishedDate(article.publishedAt, locale);
    if (rateLimited) {
      articles.push({ ...article, dateLabel, thumbnail: null, summary: null, url: null });
      continue;
    }

    try {
      const details = await getCachedArticleDetails(apiKey, article.uuid);
      articles.push({ ...article, dateLabel, ...details });
    } catch (error) {
      imagesUnavailable = true;
      console.error(`Unable to load FreeNewsAPI details for the ${feedName} feed: ${getErrorMessage(error)}`);
      articles.push({ ...article, dateLabel, thumbnail: null, summary: null, url: null });

      if (error?.status === 429) {
        rateLimited = true;
      }
    }
  }

  return { articles, imagesUnavailable, rateLimited };
}

export async function getNewsPage({
  feed,
  locale = "fr",
  offset = 0,
  limit = DEFAULT_PAGE_SIZE,
}) {
  const safeOffset = Math.max(0, Number.isFinite(offset) ? Math.floor(offset) : 0);
  const safeLimit = Math.max(1, Math.min(10, Number.isFinite(limit) ? Math.floor(limit) : DEFAULT_PAGE_SIZE));
  const apiKey = process.env.FREENEWSAPI_API_KEY;
  if (!apiKey) {
    console.error("FREENEWSAPI_API_KEY is not configured.");
    return emptyFeed(safeOffset, safeLimit);
  }

  const language = feed === "technology" ? locale : "";
  const startChunkOffset = Math.floor(safeOffset / UPSTREAM_PAGE_SIZE) * UPSTREAM_PAGE_SIZE;
  const endChunkOffset = Math.floor((safeOffset + safeLimit - 1) / UPSTREAM_PAGE_SIZE) * UPSTREAM_PAGE_SIZE;

  const collected = [];
  let hasMore = false;

  for (let chunkOffset = startChunkOffset; chunkOffset <= endChunkOffset; chunkOffset += UPSTREAM_PAGE_SIZE) {
    let chunk;
    try {
      chunk = await getCachedFeedChunk(apiKey, feed, language, chunkOffset);
    } catch (error) {
      console.error(`Unable to load the FreeNewsAPI ${feed} feed: ${getErrorMessage(error)}`);
      if (collected.length === 0) {
        return emptyFeed(safeOffset, safeLimit);
      }
      hasMore = false;
      break;
    }

    const sliceStart = Math.max(0, safeOffset - chunkOffset);
    const needed = safeLimit - collected.length;
    const sliceEnd = Math.min(chunk.items.length, sliceStart + needed);
    collected.push(...chunk.items.slice(sliceStart, sliceEnd));

    if (sliceEnd < chunk.items.length) {
      hasMore = true;
    } else {
      hasMore = chunk.hasMore && chunk.items.length > 0;
    }

    if (collected.length >= safeLimit || !chunk.hasMore || chunk.items.length === 0) {
      break;
    }
  }

  const enriched = await enrichArticlesWithDetails(apiKey, feed, collected, locale);

  return {
    articles: enriched.articles,
    offset: safeOffset,
    limit: safeLimit,
    nextOffset: safeOffset + enriched.articles.length,
    hasMore,
    unavailable: false,
    imagesUnavailable: enriched.imagesUnavailable,
    rateLimited: enriched.rateLimited,
  };
}

export async function getNewsSections(locale, { limit = DEFAULT_PAGE_SIZE } = {}) {
  const technology = await getNewsPage({ feed: "technology", locale, offset: 0, limit });
  const morocco = await getNewsPage({ feed: "morocco", locale, offset: 0, limit });

  return { technology, morocco };
}

export async function getTechnologyNews(locale) {
  return getNewsPage({ feed: "technology", locale, offset: 0, limit: HOME_NEWS_LIMIT });
}

export async function getNewsArticleUrl(apiKey, uuid) {
  const details = await getCachedArticleDetails(apiKey, uuid);
  if (!details.url) throw new Error("FreeNewsAPI did not return an article URL.");
  return details.url;
}
