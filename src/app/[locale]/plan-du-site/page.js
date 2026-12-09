import { setRequestLocale } from "next-intl/server";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { Link as IntlLink } from "@/i18n/navigation";
import { articles } from "@/app/[locale]/blog/articles";
import { getPublishedArticles } from "@/lib/blog-posts";
import { localCities, nationalKeywordPages } from "@/lib/local-seo-pages";
import { getPublishedLandingPages } from "@/lib/generated-landing-pages";
import { servicePages, serviceSlugs } from "@/lib/service-pages";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

const copy = {
  fr: {
    title: "Plan du site",
    description: "Retrouvez les pages, services, ressources et pages locales du site Yelmouss.",
    intro: "Parcourez les principales pages de Yelmouss et accédez directement aux services, aux ressources et aux pages dédiées aux villes du Maroc.",
    main: "Pages principales",
    services: "Services",
    articles: "Articles",
    local: "Développement web par ville",
    national: "Services au Maroc",
    landingPages: "Pages locales et dédiées",
    legal: "Informations légales",
    home: "Accueil",
    about: "À propos",
    contact: "Contact",
    blog: "Blog",
    sitemap: "Plan du site",
    legalPage: "Mentions légales",
    privacy: "Politique de confidentialité",
  },
  en: {
    title: "Site map",
    description: "Browse the pages, services, resources and local pages on the Yelmouss website.",
    intro: "Explore the main Yelmouss pages, services, resources and pages for cities across Morocco.",
    main: "Main pages",
    services: "Services",
    articles: "Articles",
    local: "Web development by city (French)",
    national: "Services in Morocco (French)",
    landingPages: "Local and dedicated landing pages",
    legal: "Legal information",
    home: "Home",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    sitemap: "Site map",
    legalPage: "Legal notice",
    privacy: "Privacy policy",
  },
  it: {
    title: "Mappa del sito",
    description: "Esplora le pagine, i servizi, le risorse e le pagine locali del sito Yelmouss.",
    intro: "Consulta le principali pagine di Yelmouss e accedi direttamente ai servizi, alle risorse e alle pagine dedicate alle città del Marocco.",
    main: "Pagine principali",
    services: "Servizi",
    articles: "Articoli",
    local: "Sviluppo web per città (francese)",
    national: "Servizi in Marocco (francese)",
    landingPages: "Pagine locali e dedicate",
    legal: "Informazioni legali",
    home: "Home",
    about: "Chi sono",
    contact: "Contatti",
    blog: "Blog",
    sitemap: "Mappa del sito",
    legalPage: "Note legali",
    privacy: "Informativa sulla privacy",
  },
};

function PageLinks({ items }) {
  return (
    <Stack component="ul" spacing={1} sx={{ pl: 2.5, m: 0 }}>
      {items.map(({ href, label, locale }) => (
        <Box component="li" key={`${locale || "current"}-${href}`}>
          <IntlLink
            href={href}
            locale={locale}
            style={{ color: "inherit", textDecoration: "underline" }}
          >
            {label}
          </IntlLink>
        </Box>
      ))}
    </Stack>
  );
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const text = copy[locale] || copy.fr;
  return buildPageMetadata({
    locale,
    path: "/plan-du-site",
    title: `${text.title} | Yelmouss`,
    description: text.description,
  });
}

export default async function SiteMapPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const publishedArticles = await getPublishedArticles(locale);
  const publishedLandingPages = await getPublishedLandingPages();
  const text = copy[locale] || copy.fr;
  const staticArticleSlugs = new Set(articles.map(({ slug }) => slug));
  const articleLinks = [
    ...articles.map((article) => ({
      href: `/blog/${article.slug}`,
      label: article.content[locale]?.title || article.content.fr.title,
    })),
    ...publishedArticles
      .filter(({ slug }) => !staticArticleSlugs.has(slug))
      .map((article) => ({ href: `/blog/${article.slug}`, label: article.title })),
  ];
  const mainLinks = [
    { href: "/", label: text.home },
    { href: "/about", label: text.about },
    { href: "/contact", label: text.contact },
    { href: "/blog", label: text.blog },
    { href: "/plan-du-site", label: text.sitemap },
  ];
  const serviceLinks = serviceSlugs.map((slug) => ({
    href: `/${slug}`,
    label: servicePages[slug][locale]?.heading || servicePages[slug].fr.heading,
  }));
  const legalLinks = [
    { href: "/legal", label: text.legalPage },
    { href: "/privacy", label: text.privacy },
  ];

  return (
    <Container component="main" maxWidth="md" sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 10, md: 16 } }}>
      <Box component="header" sx={{ mb: 6 }}>
        <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.8rem", md: "4.5rem" }, my: 2 }}>
          {text.title}
        </Typography>
        <Typography variant="h6" color="text.secondary">{text.intro}</Typography>
      </Box>
      <Stack spacing={5}>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.main}</Typography>
          <PageLinks items={mainLinks} />
        </Box>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.services}</Typography>
          <PageLinks items={serviceLinks} />
        </Box>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.articles}</Typography>
          <PageLinks items={[{ href: "/blog", label: text.blog }, ...articleLinks]} />
        </Box>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.local}</Typography>
          <PageLinks items={localCities.map((city) => ({
            href: `/developpeur-web/${city.slug}`,
            label: `Développeur web à ${city.name}`,
            locale: "fr",
          }))} />
        </Box>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.national}</Typography>
          <PageLinks items={nationalKeywordPages.map((page) => ({
            href: `/services-maroc/${page.slug}`,
            label: page.keyword,
            locale: "fr",
          }))} />
        </Box>
        {publishedLandingPages.length > 0 && (
          <Box component="section">
            <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.landingPages}</Typography>
            <PageLinks items={[...publishedLandingPages]
              .sort((a, b) => Number((b.locale || "fr") === locale) - Number((a.locale || "fr") === locale))
              .map((page) => {
                const pageLocale = page.locale || "fr";
                return {
                  href: `/article/${page.slug}`,
                  label: pageLocale === locale ? page.title : `${page.title} (${pageLocale.toUpperCase()})`,
                  locale: pageLocale,
                };
              })} />
          </Box>
        )}
        <Box component="section">
          <Typography component="h2" variant="h4" sx={{ mb: 2 }}>{text.legal}</Typography>
          <PageLinks items={legalLinks} />
        </Box>
      </Stack>
    </Container>
  );
}
