import { routing } from "@/i18n/routing";
import { getAvailableLandingPagePhotos } from "@/lib/generated-landing-pages";
import { getAdminSession } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);

  const requestedLocale = request.nextUrl?.searchParams?.get("locale") || routing.defaultLocale;
  const locale = routing.locales.includes(requestedLocale) ? requestedLocale : routing.defaultLocale;
  const photos = getAvailableLandingPagePhotos(locale);
  return json({ photos });
}
