import { notFound, permanentRedirect } from "next/navigation";

import { routing } from "@/i18n/routing";
import { getPublishedLandingPage } from "@/lib/generated-landing-pages";

export const dynamic = "force-dynamic";

export default async function LegacyLandingPageRedirect({ params }) {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale)) notFound();

  const page = await getPublishedLandingPage(slug, locale);
  if (!page) notFound();

  permanentRedirect(`/${locale}/article/${slug}`);
}
