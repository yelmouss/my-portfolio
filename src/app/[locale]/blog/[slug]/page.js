import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ArrowLinkButton from "@/components/ArrowLinkButton";
import PortfolioDock from "@/components/PortfolioDock";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { articles } from "../articles";
import { getPublishedArticle, getPublishedArticleLocales } from "@/lib/blog-posts";

export const dynamic = "force-dynamic";

const copy = {
  fr: { back: "Tous les articles", sources: "Pour aller plus loin" },
  en: { back: "All articles", sources: "Further reading" },
  it: { back: "Tutti gli articoli", sources: "Per approfondire" },
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    articles.map((article) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const publishedArticle = await getPublishedArticle(slug, locale);
  const legacyArticle = articles.find((item) => item.slug === slug);
  const article = publishedArticle || legacyArticle;
  if (!article || (!publishedArticle && !legacyArticle.content[locale])) notFound();
  const content = publishedArticle
    ? publishedArticle
    : legacyArticle.content[locale];
  const alternateLocales = publishedArticle
    ? await getPublishedArticleLocales(slug)
    : routing.locales;
  return buildPageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: `${content.title} | Yelmouss`,
    description: content.description,
    alternateLocales,
  });
}

export default async function ArticlePage({ params }) {
  const { locale, slug } = await params;
  const publishedArticle = await getPublishedArticle(slug, locale);
  const legacyArticle = articles.find((item) => item.slug === slug);
  const article = publishedArticle || legacyArticle;
  if (!article || (!publishedArticle && !legacyArticle.content[locale])) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const content = publishedArticle
    ? publishedArticle
    : legacyArticle.content[locale];
  const text = copy[locale] || copy.fr;
  const blocks = publishedArticle
    ? publishedArticle.blocks
    : content.sections.flatMap((section) => [
        { kind: "heading", level: 2, text: section.title },
        ...section.paragraphs.map((paragraph) => ({ kind: "paragraph", text: paragraph })),
      ]);

  return (
    <>
      <PortfolioDock locale={locale} messages={messages} />
      <Container component="main" maxWidth="md" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 10, md: 16 } }}>
        <ArrowLinkButton direction="back" href={`/${locale}/blog`} sx={{ mb: 5, px: 0 }}>
          {text.back}
        </ArrowLinkButton>
        <Box component="article">
          <Box component="header" sx={{ mb: { xs: 6, md: 8 } }}>
            <Chip label={publishedArticle ? article.category : article.category[locale]} color="primary" variant="outlined" sx={{ mb: 2 }} />
            <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.6rem", md: "4.2rem" }, lineHeight: 1.1, mb: 3 }}>
              {content.title}
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {content.description}
            </Typography>
          </Box>
          <Stack component="section" spacing={3}>
            {blocks.map((block, index) => {
              if (block.kind === "heading") {
                const Heading = block.level === 3 ? "h3" : "h2";
                return (
                  <Typography key={`${block.kind}-${index}`} component={Heading} variant={block.level === 3 ? "h5" : "h4"} fontWeight={800}>
                    {block.text}
                  </Typography>
                );
              }
              if (block.kind === "image") {
                return (
                  <Box component="figure" key={`${block.kind}-${index}`} sx={{ m: 0 }}>
                    <Box component="img" src={block.src} alt={block.alt} loading="lazy" sx={{ display: "block", width: "100%", height: "auto", borderRadius: 2 }} />
                    {block.caption && (
                      <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                        {block.caption}
                      </Typography>
                    )}
                  </Box>
                );
              }
              return (
                <Typography key={`${block.kind}-${index}`} color="text.secondary" sx={{ lineHeight: 1.9 }}>
                  {block.text}
                </Typography>
              );
            })}
          </Stack>
        </Box>
        {!publishedArticle && (
          <Box component="section" sx={{ mt: 7, pt: 4, borderTop: 1, borderColor: "divider" }}>
            <Typography component="h2" variant="h5" fontWeight={800} sx={{ mb: 2 }}>{text.sources}</Typography>
            <Box component="ul" sx={{ pl: 3, pr: 3, display: "grid", gap: 1 }}>
              {legacyArticle.sources.map((source) => (
                <li key={source.url}>
                  <MuiLink href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</MuiLink>
                </li>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </>
  );
}
