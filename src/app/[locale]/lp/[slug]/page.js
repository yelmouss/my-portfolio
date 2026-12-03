import { notFound, permanentRedirect } from "next/navigation";

import { getPublishedLandingPage } from "@/lib/generated-landing-pages";

export const dynamic = "force-dynamic";

export default async function LegacyLandingPageRedirect({ params }) {
  const { locale, slug } = await params;
  if (locale !== "fr") notFound();

  const page = await getPublishedLandingPage(slug);
  if (!page) notFound();

  permanentRedirect(`/fr/article/${slug}`);
}
