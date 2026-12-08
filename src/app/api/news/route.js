import { routing } from "@/i18n/routing";
import { getNewsPage } from "@/lib/freenews";

export const dynamic = "force-dynamic";

const ALLOWED_FEEDS = new Set(["technology", "morocco"]);

function json(data, status = 200, cacheControl = "no-store, max-age=0") {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": cacheControl },
  });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const feed = searchParams.get("feed");
  const localeParam = searchParams.get("locale") || routing.defaultLocale;
  const offsetParam = searchParams.get("offset") ?? "0";
  const limitParam = searchParams.get("limit") ?? "5";

  if (!ALLOWED_FEEDS.has(feed)) {
    return json({ error: "Invalid feed parameter." }, 400);
  }

  if (!routing.locales.includes(localeParam)) {
    return json({ error: "Invalid locale parameter." }, 400);
  }

  if (!/^\d+$/.test(offsetParam) || !/^\d+$/.test(limitParam)) {
    return json({ error: "Invalid pagination parameters." }, 400);
  }

  const offset = Number.parseInt(offsetParam, 10);
  const limit = Number.parseInt(limitParam, 10);
  if (offset < 0 || offset > 5000 || limit < 1 || limit > 10) {
    return json({ error: "Pagination parameters out of range." }, 400);
  }

  if (!process.env.FREENEWSAPI_API_KEY) {
    return json({ error: "News API is not configured." }, 503);
  }

  const page = await getNewsPage({
    feed,
    locale: localeParam,
    offset,
    limit,
  });

  if (page.unavailable) {
    return json(page, 502);
  }

  return json(page, 200, "public, s-maxage=300, stale-while-revalidate=600");
}
