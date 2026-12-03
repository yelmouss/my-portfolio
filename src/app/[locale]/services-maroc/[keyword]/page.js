import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import PortfolioDock from "@/components/PortfolioDock";
import SeoLandingPage from "@/components/SeoLandingPage";
import { getNationalPage, nationalKeywordPages } from "@/lib/local-seo-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return nationalKeywordPages.map(({ slug }) => ({ locale: "fr", keyword: slug }));
}

export async function generateMetadata({ params }) {
  const { locale, keyword } = await params;
  const page = locale === "fr" ? getNationalPage(keyword) : null;
  if (!page) notFound();

  return buildPageMetadata({
    locale,
    path: `/services-maroc/${keyword}`,
    title: page.title,
    description: page.description,
    alternateLocales: ["fr"],
  });
}

export default async function NationalServicePage({ params }) {
  const { locale, keyword } = await params;
  const page = locale === "fr" ? getNationalPage(keyword) : null;
  if (!page) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <>
      <PortfolioDock locale={locale} messages={messages} />
      <SeoLandingPage page={page} phone={messages.profile.phone} />
    </>
  );
}
