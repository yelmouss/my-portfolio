import { getNewsArticleUrl } from "@/lib/freenews";

export const dynamic = "force-dynamic";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET(_request, { params }) {
  const { uuid } = await params;
  if (!uuidPattern.test(uuid)) return json({ error: "Invalid article id." }, 400);

  const apiKey = process.env.FREENEWSAPI_API_KEY;
  if (!apiKey) return json({ error: "News API is not configured." }, 503);

  try {
    const articleUrl = await getNewsArticleUrl(apiKey, uuid);
    return Response.redirect(articleUrl, 302);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error.";
    console.error(`Unable to open the FreeNewsAPI article: ${message}`);
    return json({ error: "Unable to open this news article." }, 502);
  }
}
