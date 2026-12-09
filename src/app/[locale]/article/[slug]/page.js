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
  const pageType = page.pageType || "service";
  const location = page.location?.trim() || "";
  const list = [page.keyword];

  if (location) {
    list.push(`${page.keyword} ${location}`);
    if (locale === "en") {
      list.push(`${page.keyword} in ${location}`);
    } else if (locale === "it") {
      list.push(`${page.keyword} a ${location}`);
    } else {
      list.push(`${page.keyword} à ${location}`);
    }
  }

  if (pageType === "role") {
    if (locale === "en") {
      list.push(`freelance ${page.keyword}`, `${page.keyword} consultant`);
    } else if (locale === "it") {
      list.push(`${page.keyword} freelance`, `consulente ${page.keyword}`);
    } else {
      list.push(`${page.keyword} freelance`, `consultant ${page.keyword}`);
    }
  } else if (pageType === "article") {
    if (locale === "en") {
      list.push(`${page.keyword} guide`);
    } else if (locale === "it") {
      list.push(`guida ${page.keyword}`);
    } else {
      list.push(`guide ${page.keyword}`);
    }
  } else if (location) {
    if (locale === "en") {
      list.push(`software developer ${location}`);
    } else if (locale === "it") {
      list.push(`sviluppatore ${location}`);
    } else {
      list.push(`${page.keyword} Maroc`, `développeur ${location}`);
    }
  }

  list.push("Yelmouss");
  return [...new Set(list)];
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
