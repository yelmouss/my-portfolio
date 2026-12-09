import { routing } from "@/i18n/routing";
import { serviceSlugs } from "@/lib/service-pages";
import { siteUrl } from "@/lib/seo";
import { articles } from "@/app/[locale]/blog/articles";
import { getPublishedArticles } from "@/lib/blog-posts";
import { localCities, nationalKeywordPages } from "@/lib/local-seo-pages";
import { getPublishedLandingPages } from "@/lib/generated-landing-pages";

export const dynamic = "force-dynamic";

const pages = [
  "",
  "/about",
  "/contact",
  "/blog",
  "/plan-du-site",
  ...articles.map((article) => `/blog/${article.slug}`),
  ...serviceSlugs.map((slug) => `/${slug}`),
];

export default async function sitemap() {
  const publishedByLocale = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      articles: await getPublishedArticles(locale),
    })),
  );
  const publishedLandingPages = await getPublishedLandingPages();
  const translatedPosts = new Map();
  for (const { locale, articles: localizedArticles } of publishedByLocale) {
    for (const article of localizedArticles) {
      if (articles.some((legacyArticle) => legacyArticle.slug === article.slug)) continue;
      const locales = translatedPosts.get(article.slug) || new Set();
      locales.add(locale);
      translatedPosts.set(article.slug, locales);
    }
  }

  const staticEntries = routing.locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${siteUrl}/${locale}${page}`,
      changeFrequency: "monthly",
      priority: page === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          [
            ...routing.locales.map((l) => [l, `${siteUrl}/${l}${page}`]),
            ["x-default", `${siteUrl}/${routing.defaultLocale}${page}`],
          ],
        ),
      },
    })),
  );

  const postEntries = publishedByLocale.flatMap(({ locale, articles: localizedArticles }) =>
    localizedArticles
      .filter((article) => !articles.some((legacyArticle) => legacyArticle.slug === article.slug))
      .map((article) => {
        const locales = [...(translatedPosts.get(article.slug) || [])];
        return {
          url: `${siteUrl}/${locale}/blog/${article.slug}`,
          lastModified: article.updatedAt,
          changeFrequency: "monthly",
          priority: 0.7,
          alternates: {
            languages: Object.fromEntries([
              ...locales.map((language) => [
                language,
                `${siteUrl}/${language}/blog/${article.slug}`,
              ]),
              [
                "x-default",
                `${siteUrl}/${locales.includes(routing.defaultLocale) ? routing.defaultLocale : locale}/blog/${article.slug}`,
              ],
            ]),
          },
        };
      }),
  );

  const nationalEntries = nationalKeywordPages.map((page) => ({
    url: `${siteUrl}/fr/services-maroc/${page.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: {
      languages: {
        fr: `${siteUrl}/fr/services-maroc/${page.slug}`,
        "x-default": `${siteUrl}/fr/services-maroc/${page.slug}`,
      },
    },
  }));
  const localEntries = localCities.map((city) => ({
    url: `${siteUrl}/fr/developpeur-web/${city.slug}`,
    changeFrequency: "monthly",
    priority: 0.65,
    alternates: {
      languages: {
        fr: `${siteUrl}/fr/developpeur-web/${city.slug}`,
        "x-default": `${siteUrl}/fr/developpeur-web/${city.slug}`,
      },
    },
  }));
  const landingPageLocales = new Map();
  for (const page of publishedLandingPages) {
    const pageLocale = page.locale || "fr";
    const locales = landingPageLocales.get(page.slug) || new Set();
    locales.add(pageLocale);
    landingPageLocales.set(page.slug, locales);
  }
  const landingPageEntries = publishedLandingPages.map((page) => {
    const pageLocale = page.locale || "fr";
    const locales = [...(landingPageLocales.get(page.slug) || [pageLocale])];
    return {
      url: `${siteUrl}/${pageLocale}/article/${page.slug}`,
      lastModified: page.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
      images: page.photos.map((photo) => `${siteUrl}${photo.src}`),
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((language) => [
            language,
            `${siteUrl}/${language}/article/${page.slug}`,
          ]),
          [
            "x-default",
            `${siteUrl}/${locales.includes(routing.defaultLocale) ? routing.defaultLocale : pageLocale}/article/${page.slug}`,
          ],
        ]),
      },
    };
  });

  return [...staticEntries, ...postEntries, ...nationalEntries, ...localEntries, ...landingPageEntries];
}
