import { getMessages, setRequestLocale } from "next-intl/server";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import PortfolioDock from "@/components/PortfolioDock";
import NewsSections from "@/components/NewsSections";
import ThemedChromaGrid from "@/components/ThemedChromaGrid";
import { buildPageMetadata } from "@/lib/seo";
import { articles } from "./articles";
import { getPublishedArticles } from "@/lib/blog-posts";

export const dynamic = "force-dynamic";

const copy = {
  fr: {
    title: "Blog : logiciels, développement et technologie",
    description: "Des ressources pratiques pour concevoir, maintenir et faire évoluer vos logiciels.",
    eyebrow: "Ressources",
    ownNews: "Actualités Yelmouss",
  },
  en: {
    title: "Blog: software, development and technology",
    description: "Practical resources for designing, maintaining and evolving software.",
    eyebrow: "Resources",
    ownNews: "Yelmouss news",
  },
  ar: {
    title: "المدونة: البرمجيات والتطوير والتقنية",
    description: "موارد عملية لتصميم البرمجيات وصيانتها وتطويرها.",
    eyebrow: "موارد",
    ownNews: "أخبار Yelmouss",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const text = copy[locale];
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
  const text = copy[locale];
  const publishedArticles = await getPublishedArticles(locale);
  const staticArticles = articles.map((article) => ({
    slug: article.slug,
    category: article.category[locale],
    title: article.content[locale].title,
    description: article.content[locale].description,
    coverImage: "",
  }));
  const staticSlugs = new Set(staticArticles.map((article) => article.slug));
  const visibleArticles = [
    ...publishedArticles.filter((article) => !staticSlugs.has(article.slug)),
    ...staticArticles,
  ];

  return (
    <>
      <PortfolioDock locale={locale} messages={messages} />
      <Container component="main" maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 10, md: 16 } }}>
        <Box component="header" sx={{ maxWidth: 850, mb: { xs: 6, md: 9 } }}>
          <Typography variant="overline" color="primary">{text.eyebrow}</Typography>
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.8rem", md: "4.5rem" }, lineHeight: 1.08, my: 2 }}>
            {text.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            {text.description}
          </Typography>
        </Box>
        <NewsSections locale={locale} />
        <Box component="section" aria-labelledby="yelmouss-news-heading">
          <Typography id="yelmouss-news-heading" component="h2" variant="h3" fontWeight={800} sx={{ mb: 3 }}>
            {text.ownNews}
          </Typography>
          <ThemedChromaGrid
            items={visibleArticles.map((article) => ({
              image: article.coverImage || null,
              title: article.title,
              subtitle: article.category,
              description: article.description,
              accent: "#A3E635",
              url: `/${locale}/blog/${article.slug}`,
              target: "_self",
            }))}
            columns={3}
            minCardWidth={240}
            gap={20}
            radius={240}
            softness={0.65}
            grayscale={0.9}
            dim={0.1}
            glow={0.3}
            borderGlow={0.6}
            cardRadius={20}
            aspectRatio="16 / 9"
          />
        </Box>
      </Container>
    </>
  );
}
