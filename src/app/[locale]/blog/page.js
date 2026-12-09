import { Suspense } from "react";
import { getMessages, setRequestLocale } from "next-intl/server";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import PortfolioDock from "@/components/PortfolioDock";
import NewsSections, { NewsSectionsSkeleton } from "@/components/NewsSections";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import ThemedChromaGrid from "@/components/ThemedChromaGrid";
import { buildPageMetadata, siteName, siteUrl } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data";
import { articles } from "./articles";
import { getPublishedArticles } from "@/lib/blog-posts";

export const dynamic = "force-dynamic";

const FALLBACK_MASCOT = "/Inverted Black-and-White Cartoon Avatar.png";

const copy = {
  fr: {
    title: "Blog : logiciels, développement et technologie",
    description: "Des ressources pratiques pour concevoir, maintenir et faire évoluer vos logiciels, ainsi qu’une veille tech et Maroc en continu.",
    eyebrow: "Ressources",
    ownNews: "Actualités Yelmouss",
    readArticle: "Lire l’article",
    breadcrumbLabel: "Fil d’Ariane",
    homeLabel: "Accueil",
    blogLabel: "Blog",
    techJump: "Actualités tech",
    moroccoJump: "Actualités au Maroc",
    yelmoussJump: "Articles Yelmouss",
  },
  en: {
    title: "Blog: software, development and technology",
    description: "Practical resources for designing, maintaining and evolving software, alongside continuous tech and Morocco news.",
    eyebrow: "Resources",
    ownNews: "Yelmouss news",
    readArticle: "Read article",
    breadcrumbLabel: "Breadcrumb",
    homeLabel: "Home",
    blogLabel: "Blog",
    techJump: "Technology news",
    moroccoJump: "Morocco news",
    yelmoussJump: "Yelmouss articles",
  },
  it: {
    title: "Blog: software, sviluppo e tecnologia",
    description: "Risorse pratiche per progettare, mantenere e far evolvere il software, insieme a notizie tech e dal Marocco sempre aggiornate.",
    eyebrow: "Risorse",
    ownNews: "Notizie Yelmouss",
    readArticle: "Leggi l'articolo",
    breadcrumbLabel: "Percorso di navigazione",
    homeLabel: "Home",
    blogLabel: "Blog",
    techJump: "Notizie tech",
    moroccoJump: "Notizie dal Marocco",
    yelmoussJump: "Articoli Yelmouss",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const text = copy[locale] || copy.fr;
  return buildPageMetadata({
    locale,
    path: "/blog",
    title: `${text.title} | Yelmouss`,
    description: text.description,
  });
}

export default async function BlogPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  const text = copy[locale] || copy.fr;
  const publishedArticles = await getPublishedArticles(locale);
  const staticArticles = articles.map((article) => ({
    slug: article.slug,
    category: article.category[locale] || article.category.fr,
    title: (article.content[locale] || article.content.fr).title,
    description: (article.content[locale] || article.content.fr).description,
    coverImage: "",
  }));
  const staticSlugs = new Set(staticArticles.map((article) => article.slug));
  const visibleArticles = [
    ...publishedArticles.filter((article) => !staticSlugs.has(article.slug)),
    ...staticArticles,
  ];

  const pageUrl = `${siteUrl}/${locale}/blog`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: text.homeLabel, item: `${siteUrl}/${locale}` },
          { "@type": "ListItem", position: 2, name: text.blogLabel, item: pageUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: text.title,
        description: text.description,
        isPartOf: { "@id": `${siteUrl}/#website`, name: siteName, url: siteUrl },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PortfolioDock locale={locale} messages={messages} />
      <Container component="main" maxWidth="lg" sx={{ pt: { xs: 5, md: 8 }, pb: { xs: 10, md: 16 } }}>
        <PageBreadcrumb
          locale={locale}
          ariaLabel={text.breadcrumbLabel}
          items={[
            { label: text.homeLabel, href: "/" },
            { label: text.blogLabel },
          ]}
        />

        <Box component="header" sx={{ maxWidth: 880, mb: { xs: 5, md: 7 } }}>
          <Chip label={text.eyebrow} color="primary" variant="outlined" size="small" sx={{ mb: 1.5, fontWeight: 700 }} />
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.5rem", md: "4.25rem" }, lineHeight: 1.08, mb: 2 }}>
            {text.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.7, mb: 3 }}>
            {text.description}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} flexWrap="wrap" gap={1}>
            <Chip component="a" href="#technology-news" clickable label={text.techJump} variant="outlined" sx={{ width: { xs: "100%", sm: "auto" }, justifyContent: "center", height: 40 }} />
            <Chip component="a" href="#morocco-news" clickable label={text.moroccoJump} variant="outlined" sx={{ width: { xs: "100%", sm: "auto" }, justifyContent: "center", height: 40 }} />
            <Chip component="a" href="#yelmouss-news-heading" clickable label={text.yelmoussJump} variant="outlined" sx={{ width: { xs: "100%", sm: "auto" }, justifyContent: "center", height: 40 }} />
          </Stack>
        </Box>

        <Suspense fallback={<NewsSectionsSkeleton />}>
          <NewsSections locale={locale} />
        </Suspense>

        <Box component="section" aria-labelledby="yelmouss-news-heading">
          <Typography id="yelmouss-news-heading" component="h2" variant="h3" fontWeight={800} sx={{ mb: 3 }}>
            {text.ownNews}
          </Typography>
          <ThemedChromaGrid
            items={visibleArticles.map((article) => ({
              key: article.slug,
              image: article.coverImage || null,
              title: article.title,
              subtitle: article.category,
              description: article.description,
              ctaLabel: text.readArticle,
              url: `/${locale}/blog/${article.slug}`,
              target: "_self",
            }))}
            columns={3}
            minCardWidth={240}
            gap={20}
            radius={240}
            softness={0.65}
            grayscale={0.85}
            dim={0.1}
            glow={0.3}
            borderGlow={0.6}
            cardRadius={20}
            aspectRatio="16 / 9"
            fallbackImage={FALLBACK_MASCOT}
            multilineTitle
          />
        </Box>
      </Container>
    </>
  );
}
