import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import GeneratedSeoLandingPage from "@/components/GeneratedSeoLandingPage";
import PortfolioDock from "@/components/PortfolioDock";
import { getPublishedLandingPage, getRelatedLandingPages } from "@/lib/generated-landing-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function findPage(locale, slug) {
  return locale === "fr" ? getPublishedLandingPage(slug) : null;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const page = await findPage(locale, slug);
  if (!page) notFound();

  const coverPhoto =
    page.photos?.find((photo) => !photo.src.toLowerCase().endsWith(".svg")) ||
    page.photos?.[0];
  return buildPageMetadata({
    locale,
    path: `/article/${slug}`,
    title: page.title,
    description: page.description,
    alternateLocales: ["fr"],
    keywords: [
      page.keyword,
      `${page.keyword} ${page.location}`,
      `${page.keyword} à ${page.location}`,
      `${page.keyword} Maroc`,
      `développeur ${page.location}`,
      "Yelmouss",
    ],
    images: coverPhoto ? [{ url: coverPhoto.src, alt: coverPhoto.alt }] : undefined,
  });
}

export default async function GeneratedLandingPage({ params }) {
  const { locale, slug } = await params;
  const page = await findPage(locale, slug);
  if (!page) notFound();

  setRequestLocale(locale);
  const [messages, relatedPages] = await Promise.all([
    getMessages(),
    getRelatedLandingPages(slug, 4),
  ]);
  return (
    <>
      <PortfolioDock locale={locale} messages={messages} />
      <GeneratedSeoLandingPage
        page={page}
        phone={messages.profile.phone}
        relatedPages={relatedPages}
      />
    </>
  );
}
