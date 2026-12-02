import "server-only";

import { unstable_cache } from "next/cache";

const NEWS_API_URL = "https://api.freenewsapi.io/v1";
const NEWS_LIMIT = 6;
const ARTICLE_DETAILS_LIMIT = 2;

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

const getCachedFeed = unstable_cache(
  async (apiKey, feed, language) => {
    const query = new URLSearchParams({ order_by: "recent" });
    if (feed === "technology") {
      query.set("topic", "technology");
      query.set("language", language);
    } else {
      query.set("country", "MA");
    }

    const listResponse = await fetch(`${NEWS_API_URL}/news?${query}`, {
      headers: { "x-api-key": apiKey },
    });
    await ensureSuccessfulResponse(listResponse, "FreeNewsAPI news request");

    const listResult = await listResponse.json();
    if (!Array.isArray(listResult.data)) {
      throw new Error("FreeNewsAPI returned an invalid news list.");
    }

    return listResult.data.slice(0, NEWS_LIMIT).map((item) => ({
      uuid: item.uuid,
      title: item.title,
      publisher: item.publisher,
      publishedAt: item.published_at,
    }));
  },
  ["freenews-feed-v1"],
  { revalidate: 1800 },
);

const getCachedArticleDetails = unstable_cache(
  async (apiKey, uuid) => {
    const detailsUrl = new URL(`${NEWS_API_URL}/details`);
    detailsUrl.searchParams.set("uuid", uuid);
    const response = await fetch(detailsUrl, {
      headers: { "x-api-key": apiKey },
    });
    if (response.status === 429) {
      console.warn("FreeNewsAPI article details were rate limited; caching the fallback.");
      return { rateLimited: true };
    }
    await ensureSuccessfulResponse(response, "FreeNewsAPI article request");

    const result = await response.json();
    if (!result.data?.title) {
      throw new Error("FreeNewsAPI returned invalid article details.");
    }

    return {
      rateLimited: false,
      thumbnail: safeHttpUrl(result.data.thumbnail),
      summary: result.data.incipit,
      url: safeHttpUrl(result.data.original_url),
    };
  },
  ["freenews-article-details-v1"],
  { revalidate: 21600 },
);

function emptyFeed() {
  return { articles: [], unavailable: true, imagesUnavailable: false, rateLimited: false };
}

async function loadFeed(apiKey, feed, language) {
  try {
    return {
      articles: await getCachedFeed(apiKey, feed, language),
      unavailable: false,
      imagesUnavailable: false,
      rateLimited: false,
    };
  } catch (error) {
    console.error(`Unable to load the FreeNewsAPI ${feed} feed: ${getErrorMessage(error)}`);
    return emptyFeed();
  }
}

async function addArticleDetails(apiKey, feedName, feed) {
  if (feed.unavailable) return feed;

  const articles = [];
  let imagesUnavailable = false;
  const detailCount = Math.min(feed.articles.length, ARTICLE_DETAILS_LIMIT);

  for (let index = 0; index < detailCount; index += 1) {
    const article = feed.articles[index];
    try {
      const details = await getCachedArticleDetails(apiKey, article.uuid);
      if (details.rateLimited) {
        articles.push(article, ...feed.articles.slice(index + 1));
        return { ...feed, articles, imagesUnavailable: true, rateLimited: true };
      }
      articles.push({ ...article, ...details });
    } catch (error) {
      imagesUnavailable = true;
      console.error(`Unable to load FreeNewsAPI details for the ${feedName} feed: ${getErrorMessage(error)}`);
      articles.push(article);

      if (error?.status === 429) {
        articles.push(...feed.articles.slice(index + 1));
        return { ...feed, articles, imagesUnavailable: true, rateLimited: true };
      }
    }
  }

  articles.push(...feed.articles.slice(detailCount));
  imagesUnavailable ||= articles.some((article) => !article.thumbnail);
  return { ...feed, articles, imagesUnavailable, rateLimited: false };
}

export async function getNewsSections(locale) {
  const apiKey = process.env.FREENEWSAPI_API_KEY;
  if (!apiKey) {
    console.error("FREENEWSAPI_API_KEY is not configured.");
    return { technology: emptyFeed(), morocco: emptyFeed() };
  }

  const [technology, morocco] = await Promise.all([
    loadFeed(apiKey, "technology", locale),
    loadFeed(apiKey, "morocco", ""),
  ]);

  const technologyWithDetails = await addArticleDetails(apiKey, "technology", technology);
  const moroccoWithDetails = technologyWithDetails.rateLimited
    ? { ...morocco, imagesUnavailable: !morocco.unavailable, rateLimited: true }
    : await addArticleDetails(apiKey, "Morocco", morocco);

  return { technology: technologyWithDetails, morocco: moroccoWithDetails };
}

export async function getTechnologyNews(locale) {
  const apiKey = process.env.FREENEWSAPI_API_KEY;
  if (!apiKey) {
    console.error("FREENEWSAPI_API_KEY is not configured.");
    return emptyFeed();
  }

  const feed = await loadFeed(apiKey, "technology", locale);
  return addArticleDetails(apiKey, "technology", feed);
}

export async function getNewsArticleUrl(apiKey, uuid) {
  const details = await getCachedArticleDetails(apiKey, uuid);
  if (!details.url) throw new Error("FreeNewsAPI did not return an article URL.");
  return details.url;
}
