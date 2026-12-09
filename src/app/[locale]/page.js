import { getMessages, setRequestLocale } from "next-intl/server";

import PortfolioHome from "@/components/PortfolioHome";
import EditorialSections from "@/components/EditorialSections";
import { buildPageMetadata } from "@/lib/seo";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/structured-data";
import { editorialCopy } from "@/lib/editorial-copy";
import { getTechnologyNews } from "@/lib/freenews";

export const dynamic = "force-dynamic";

const homeSeo = {
  fr: {
    title: "Développement logiciel au Maroc | Yelmouss",
    description:
      "Conception de logiciels web, mobiles et desktop sur mesure, ainsi que de plateformes web adaptées à votre activité.",
  },
  en: {
    title: "Custom Software Development | Yelmouss",
    description:
      "Custom software for web, mobile and desktop, alongside web platforms built around your business needs.",
  },
  it: {
    title: "Sviluppo software su misura | Yelmouss",
    description:
      "Software personalizzati per web, dispositivi mobili e desktop, oltre a piattaforme web su misura per la tua attività.",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const seo = homeSeo[locale] || homeSeo.fr;
  return buildPageMetadata({ locale, title: seo.title, description: seo.description });
}

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages();
  const seo = homeSeo[locale] || homeSeo.fr;
  const jsonLd = buildHomeJsonLd({ locale, messages, description: seo.description });
  const techNews = await getTechnologyNews(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PortfolioHome locale={locale} messages={messages} techNews={techNews}>
        <EditorialSections {...(editorialCopy[locale] || editorialCopy.fr).home} />
      </PortfolioHome>
    </>
  );
}
