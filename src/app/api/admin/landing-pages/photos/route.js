import { getAvailableLandingPagePhotos } from "@/lib/generated-landing-pages";
import { getAdminSession } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET() {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);

  const photos = getAvailableLandingPagePhotos();
  return json({ photos });
}
