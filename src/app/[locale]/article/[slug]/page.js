import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import GeneratedSeoLandingPage from "@/components/GeneratedSeoLandingPage";
import PortfolioDock from "@/components/PortfolioDock";
import { routing } from "@/i18n/routing";
import {
  getPublishedLandingPage,
  getPublishedLandingPageLocales,
  getRelatedLandingPages,
} from "@/lib/generated-landing-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function findPage(locale, slug) {
  return routing.locales.includes(locale) ? getPublishedLandingPage(slug, locale) : null;
}

function buildLocalizedKeywords(locale, page) {
  if (locale === "en") {
    return [
      page.keyword,
      `${page.keyword} ${page.location}`,
      `${page.keyword} in ${page.location}`,
      `software developer ${page.location}`,
      "Yelmouss",
    ];
  }
  if (locale === "it") {
    return [
      page.keyword,
      `${page.keyword} ${page.location}`,
      `${page.keyword} a ${page.location}`,
      `sviluppatore ${page.location}`,
      "Yelmouss",
    ];
  }
  return [
    page.keyword,
    `${page.keyword} ${page.location}`,
    `${page.keyword} à ${page.location}`,
    `${page.keyword} Maroc`,
    `développeur ${page.location}`,
    "Yelmouss",
  ];
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const page = await findPage(locale, slug);
  if (!page) notFound();

  const alternateLocales = await getPublishedLandingPageLocales(slug);
  const coverPhoto =
    page.photos?.find((photo) => !photo.src.toLowerCase().endsWith(".svg")) ||
    page.photos?.[0];
  return buildPageMetadata({
    locale,
    path: `/article/${slug}`,
    title: page.title,
    description: page.description,
    alternateLocales: alternateLocales.length > 0 ? alternateLocales : [locale],
    keywords: buildLocalizedKeywords(locale, page),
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
    getRelatedLandingPages(slug, locale, 4),
  ]);
  return (
    <>
      <PortfolioDock locale={locale} messages={messages} />
      <GeneratedSeoLandingPage
        page={page}
        locale={locale}
        phone={messages.profile.phone}
        relatedPages={relatedPages}
      />
    </>
  );
}
