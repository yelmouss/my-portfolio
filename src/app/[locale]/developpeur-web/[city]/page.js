import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import PortfolioDock from "@/components/PortfolioDock";
import SeoLandingPage from "@/components/SeoLandingPage";
import { localCities, getCityPage } from "@/lib/local-seo-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return localCities.map(({ slug }) => ({ locale: "fr", city: slug }));
}

export async function generateMetadata({ params }) {
  const { locale, city } = await params;
  const page = locale === "fr" ? getCityPage(city) : null;
  if (!page) notFound();

  return buildPageMetadata({
    locale,
    path: `/developpeur-web/${city}`,
    title: page.title,
    description: page.description,
    alternateLocales: ["fr"],
  });
}

export default async function LocalCityPage({ params }) {
  const { locale, city } = await params;
  const page = locale === "fr" ? getCityPage(city) : null;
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
