import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import GeneratedSeoLandingPage from "@/components/GeneratedSeoLandingPage";
import { getPublishedLandingPage } from "@/lib/generated-landing-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function findPage(locale, slug) {
  return locale === "fr" ? getPublishedLandingPage(slug) : null;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const page = await findPage(locale, slug);
  if (!page) notFound();

  return buildPageMetadata({
    locale,
    path: `/lp/${slug}`,
    title: page.title,
    description: page.description,
    alternateLocales: ["fr"],
  });
}

export default async function GeneratedLandingPage({ params }) {
  const { locale, slug } = await params;
  const page = await findPage(locale, slug);
  if (!page) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  return <GeneratedSeoLandingPage page={page} phone={messages.profile.phone} />;
}
