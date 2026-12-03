import { getAdminSession } from "@/lib/require-admin";
import { getCandidateLandingPageModels } from "@/lib/openrouter-models";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET() {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.OPENROUTER_API_KEY) {
    return json({ error: "OPENROUTER_API_KEY n’est pas configurée." }, 503);
  }

  const models = await getCandidateLandingPageModels(process.env.OPENROUTER_API_KEY);
  return json({ models });
}
