import { getMessages, setRequestLocale } from "next-intl/server";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import PortfolioDock from "@/components/PortfolioDock";
import ArrowLinkButton from "@/components/ArrowLinkButton";
import NewsSections from "@/components/NewsSections";
import { buildPageMetadata } from "@/lib/seo";
import { articles } from "./articles";
import { getPublishedArticles } from "@/lib/blog-posts";

export const dynamic = "force-dynamic";

const copy = {
  fr: {
    title: "Blog : logiciels, développement et technologie",
    description: "Des ressources pratiques pour concevoir, maintenir et faire évoluer vos logiciels.",
    eyebrow: "Ressources",
    read: "Lire l'article",
    ownNews: "Actualités Yelmouss",
  },
  en: {
    title: "Blog: software, development and technology",
    description: "Practical resources for designing, maintaining and evolving software.",
    eyebrow: "Resources",
    read: "Read article",
    ownNews: "Yelmouss news",
  },
  ar: {
    title: "المدونة: البرمجيات والتطوير والتقنية",
    description: "موارد عملية لتصميم البرمجيات وصيانتها وتطويرها.",
    eyebrow: "موارد",
    read: "اقرأ المقال",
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
          <Grid container spacing={3}>
            {visibleArticles.map((article) => {
              return (
                <Grid key={article.slug} size={{ xs: 12, md: 6 }}>
                  <Card component="article" variant="outlined" sx={{ height: "100%" }}>
                    <CardContent sx={{ p: { xs: 3, md: 4 }, height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
                      <Chip label={article.category} color="primary" variant="outlined" />
                      <Typography component="h3" variant="h5" fontWeight={800}>{article.title}</Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{article.description}</Typography>
                      <ArrowLinkButton href={`/${locale}/blog/${article.slug}`} sx={{ mt: "auto", px: 0 }}>
                        {text.read}
                        <span className="sr-only"> : {article.title}</span>
                      </ArrowLinkButton>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </>
  );
}
