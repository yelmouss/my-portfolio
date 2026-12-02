import { routing } from "@/i18n/routing";
import { serviceSlugs } from "@/lib/service-pages";
import { siteUrl } from "@/lib/seo";
import { articles } from "@/app/[locale]/blog/articles";
import { getPublishedArticles } from "@/lib/blog-posts";

export const dynamic = "force-dynamic";

const pages = [
  "",
  "/about",
  "/contact",
  "/legal",
  "/privacy",
  "/blog",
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

  return [...staticEntries, ...postEntries];
}
