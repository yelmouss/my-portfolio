import { routing } from "@/i18n/routing";

const productionSiteUrl = "https://www.yelmouss.ma";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const siteUrl =
  process.env.NODE_ENV === "production"
    ? productionSiteUrl
    : configuredSiteUrl || productionSiteUrl;
export const siteName = "Yelmouss";

const ogLocales = { fr: "fr_MA", en: "en_US", ar: "ar_MA" };

export function localizedPath(locale, path = "") {
  return `/${locale}${path}`;
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  index = true,
  alternateLocales = routing.locales,
}) {
  const locales = [...new Set(alternateLocales)];
  const languages = Object.fromEntries(
    locales.map((language) => [language, localizedPath(language, path)]),
  );
  languages["x-default"] = localizedPath(
    locales.includes(routing.defaultLocale) ? routing.defaultLocale : locale,
    path,
  );

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: localizedPath(locale, path), languages },
    robots: { index, follow: true },
    openGraph: {
      type: "website",
      siteName,
      url: `${siteUrl}${localizedPath(locale, path)}`,
      title,
      description,
      locale: ogLocales[locale],
      images: [{ url: "/Mascotte B.png", width: 512, height: 512, alt: siteName }],
    },
    twitter: { card: "summary", title, description, images: ["/Mascotte B.png"] },
  };
}
