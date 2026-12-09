import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ContactActions from "@/components/ContactActions";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import { selectFallbackDocResources, selectInternalPillarLinks } from "@/lib/landing-page-links";
import { localCities } from "@/lib/local-seo-pages";
import { siteName, siteUrl } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data";

const MARKDOWN_LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const IN_LANGUAGE = { fr: "fr-MA", en: "en", it: "it-IT" };
const DATE_LOCALE = { fr: "fr-FR", en: "en-US", it: "it-IT" };
const MOROCCAN_CITY_NAMES = new Set(
  localCities.map((city) =>
    city.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase(),
  ),
);

const UI_COPY = {
  fr: {
    breadcrumbAria: "Fil d’Ariane",
    home: "Accueil",
    siteMap: "Plan du site",
    overline: {
      service: (keyword, location) => (location ? `${keyword} · ${location}` : keyword),
      role: (keyword, location) =>
        location ? `Métier & expertise · ${keyword} · ${location}` : `Métier & expertise · ${keyword}`,
      article: (keyword, location) => (location ? `Article · ${keyword} · ${location}` : `Article · ${keyword}`),
    },
    updatedPrefix: {
      service: (dateLabel, location) =>
        location ? `Mis à jour le ${dateLabel} · ${location} et à distance` : `Mis à jour le ${dateLabel}`,
      role: (dateLabel, location) =>
        location
          ? `Mis à jour le ${dateLabel} · Mission ${location} et à distance`
          : `Mis à jour le ${dateLabel} · À distance`,
      article: (dateLabel, location) =>
        location ? `Mis à jour le ${dateLabel} · ${location}` : `Mis à jour le ${dateLabel}`,
    },
    callPrefix: "Appeler",
    whatsappLabel: "Écrire sur WhatsApp",
    whatsappMessage: {
      service: (keyword, location) =>
        location
          ? `Bonjour, je souhaite discuter d’un projet ${keyword} à ${location}.`
          : `Bonjour, je souhaite discuter d’un projet ${keyword}.`,
      role: (keyword, location) =>
        location
          ? `Bonjour, je souhaite échanger au sujet d’une mission ou d’un poste de ${keyword} (${location}).`
          : `Bonjour, je souhaite échanger au sujet d’une mission ou d’un poste de ${keyword}.`,
      article: (keyword) =>
        `Bonjour, je souhaite échanger suite à votre article sur « ${keyword} ».`,
    },
    highlightsTitle: {
      service: (location) => (location ? `En bref : points clés (${location})` : "En bref : points clés"),
      role: (location) => (location ? `En bref : profil & périmètre (${location})` : "En bref : profil & périmètre"),
      article: () => "En bref : l’essentiel à retenir",
    },
    photosAria: "Photos, projets et technologies",
    faqTitle: "Questions fréquentes",
    resourcesTitle: "Documentation et ressources de référence",
    internalTitle: {
      service: "Services et pages complémentaires",
      role: "Parcours et pages complémentaires",
      article: "Pour aller plus loin sur le site",
    },
    allLocalPages: "Toutes les pages locales et services (Plan du site)",
    ctaTitle: {
      service: "Parlons de votre projet",
      role: "Échanger sur une mission ou une collaboration",
      article: "Une question sur ce sujet ?",
    },
    ctaBody: {
      service:
        "Présentez votre besoin et les fonctions prioritaires. Nous pourrons convenir d’un premier échange pour clarifier le périmètre et les prochaines étapes.",
      role:
        "Partagez votre contexte, l’organisation de l’équipe et les objectifs du poste ou de la mission. Nous pourrons échanger sur les modalités de collaboration.",
      article:
        "Vous souhaitez approfondir un point de cet article ou discuter de son application à votre contexte ? N’hésitez pas à me contacter.",
    },
    ctaButton: "Formulaire de contact",
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    home: "Home",
    siteMap: "Site map",
    overline: {
      service: (keyword, location) => (location ? `${keyword} · ${location}` : keyword),
      role: (keyword, location) =>
        location ? `Role & expertise · ${keyword} · ${location}` : `Role & expertise · ${keyword}`,
      article: (keyword, location) => (location ? `Article · ${keyword} · ${location}` : `Article · ${keyword}`),
    },
    updatedPrefix: {
      service: (dateLabel, location) =>
        location ? `Updated ${dateLabel} · ${location} & remote` : `Updated ${dateLabel}`,
      role: (dateLabel, location) =>
        location ? `Updated ${dateLabel} · ${location} & remote roles` : `Updated ${dateLabel} · Remote`,
      article: (dateLabel, location) => (location ? `Updated ${dateLabel} · ${location}` : `Updated ${dateLabel}`),
    },
    callPrefix: "Call",
    whatsappLabel: "Chat on WhatsApp",
    whatsappMessage: {
      service: (keyword, location) =>
        location
          ? `Hello, I would like to discuss a ${keyword} project in ${location}.`
          : `Hello, I would like to discuss a ${keyword} project.`,
      role: (keyword, location) =>
        location
          ? `Hello, I would like to discuss a ${keyword} role or mission (${location}).`
          : `Hello, I would like to discuss a ${keyword} role or mission.`,
      article: (keyword) =>
        `Hello, I would like to discuss your article on "${keyword}".`,
    },
    highlightsTitle: {
      service: (location) => (location ? `At a glance: key takeaways (${location})` : "At a glance: key takeaways"),
      role: (location) => (location ? `At a glance: role scope (${location})` : "At a glance: role scope"),
      article: () => "At a glance: key takeaways",
    },
    photosAria: "Photos, projects and technologies",
    faqTitle: "Frequently asked questions",
    resourcesTitle: "Documentation and reference resources",
    internalTitle: {
      service: "Related services and pages",
      role: "Background and related pages",
      article: "Explore more on the site",
    },
    allLocalPages: "All local and service pages (Site map)",
    ctaTitle: {
      service: "Let's discuss your project",
      role: "Discuss a role or collaboration",
      article: "Questions about this topic?",
    },
    ctaBody: {
      service:
        "Share your goals and priority features. We can schedule an initial conversation to clarify the scope and next steps.",
      role:
        "Share your context, team setup, and mission goals. We can discuss how this role fits your organization.",
      article:
        "Would you like to explore a point from this article further or discuss how it applies to your context? Feel free to reach out.",
    },
    ctaButton: "Contact form",
  },
  it: {
    breadcrumbAria: "Percorso di navigazione",
    home: "Home",
    siteMap: "Mappa del sito",
    overline: {
      service: (keyword, location) => (location ? `${keyword} · ${location}` : keyword),
      role: (keyword, location) =>
        location ? `Ruolo e competenze · ${keyword} · ${location}` : `Ruolo e competenze · ${keyword}`,
      article: (keyword, location) => (location ? `Articolo · ${keyword} · ${location}` : `Articolo · ${keyword}`),
    },
    updatedPrefix: {
      service: (dateLabel, location) =>
        location ? `Aggiornato il ${dateLabel} · ${location} e da remoto` : `Aggiornato il ${dateLabel}`,
      role: (dateLabel, location) =>
        location
          ? `Aggiornato il ${dateLabel} · ${location} e da remoto`
          : `Aggiornato il ${dateLabel} · Da remoto`,
      article: (dateLabel, location) =>
        location ? `Aggiornato il ${dateLabel} · ${location}` : `Aggiornato il ${dateLabel}`,
    },
    callPrefix: "Chiama",
    whatsappLabel: "Scrivimi su WhatsApp",
    whatsappMessage: {
      service: (keyword, location) =>
        location
          ? `Ciao, vorrei parlare di un progetto ${keyword} a ${location}.`
          : `Ciao, vorrei parlare di un progetto ${keyword}.`,
      role: (keyword, location) =>
        location
          ? `Ciao, vorrei confrontarmi riguardo a un incarico o ruolo di ${keyword} (${location}).`
          : `Ciao, vorrei confrontarmi riguardo a un incarico o ruolo di ${keyword}.`,
      article: (keyword) =>
        `Ciao, vorrei approfondire il tuo articolo su "${keyword}".`,
    },
    highlightsTitle: {
      service: (location) => (location ? `In breve: punti chiave (${location})` : "In breve: punti chiave"),
      role: (location) => (location ? `In breve: profilo e ambito (${location})` : "In breve: profilo e ambito"),
      article: () => "In breve: punti chiave dell'articolo",
    },
    photosAria: "Foto, progetti e tecnologie",
    faqTitle: "Domande frequenti",
    resourcesTitle: "Documentazione e risorse di riferimento",
    internalTitle: {
      service: "Servizi e pagine correlate",
      role: "Profilo e pagine correlate",
      article: "Altre risorse sul sito",
    },
    allLocalPages: "Tutte le pagine locali e i servizi (Mappa del sito)",
    ctaTitle: {
      service: "Parliamo del tuo progetto",
      role: "Parliamo di un incarico o collaborazione",
      article: "Domande su questo argomento?",
    },
    ctaBody: {
      service:
        "Raccontami le tue esigenze e le funzionalità prioritarie. Possiamo fissare un primo confronto per definire ambito e prossimi passi.",
      role:
        "Condividi il contesto, l'organizzazione del team e gli obiettivi del ruolo o della collaborazione. Possiamo confrontarci sulle modalità operative.",
      article:
        "Vuoi approfondire un punto di questo articolo o capire come applicarlo al tuo contesto? Scrivimi pure.",
    },
    ctaButton: "Modulo di contatto",
  },
};

function isMoroccanLocation(location) {
  const normalized = String(location || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  if (!normalized) return false;
  if (
    normalized.includes("maroc") ||
    normalized.includes("morocco") ||
    normalized.includes("marocco")
  ) {
    return true;
  }
  return MOROCCAN_CITY_NAMES.has(normalized);
}

function renderRichText(text) {
  if (typeof text !== "string" || !text.includes("](")) return text;

  const nodes = [];
  let lastIndex = 0;
  let match;
  MARKDOWN_LINK_PATTERN.lastIndex = 0;

  while ((match = MARKDOWN_LINK_PATTERN.exec(text)) !== null) {
    const [fullMatch, label, rawUrl] = match;
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const isExternal = rawUrl.startsWith("https://");
    const isInternal = rawUrl.startsWith("/") && !rawUrl.startsWith("//");

    if (isExternal) {
      nodes.push(
        <MuiLink
          key={`${match.index}-${rawUrl}`}
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          underline="always"
        >
          {label}
        </MuiLink>,
      );
    } else if (isInternal) {
      nodes.push(
        <Link
          key={`${match.index}-${rawUrl}`}
          href={rawUrl}
          className="underline underline-offset-4 text-[var(--primary)] hover:opacity-80"
        >
          {label}
        </Link>,
      );
    } else {
      nodes.push(fullMatch);
    }

    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : text;
}

function formatDate(value, locale) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(DATE_LOCALE[locale] || "fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function GeneratedSeoLandingPage({
  page,
  locale: propLocale,
  phone,
  relatedPages = [],
}) {
  const locale = UI_COPY[propLocale || page.locale] ? propLocale || page.locale : "fr";
  const pageType = page.pageType === "role" || page.pageType === "article" ? page.pageType : "service";
  const location = page.location?.trim() || "";
  const copy = UI_COPY[locale];
  const inLanguage = IN_LANGUAGE[locale] || "fr-MA";
  const pageUrl = `${siteUrl}/${locale}/article/${page.slug}`;
  const personId = `${siteUrl}/#person`;
  const businessId = `${siteUrl}/#business`;
  const websiteId = `${siteUrl}/#website`;
  const resources =
    Array.isArray(page.resources) && page.resources.length > 0
      ? page.resources
      : pageType === "service"
        ? selectFallbackDocResources(page.keyword, 4, locale)
        : [];
  const highlights = Array.isArray(page.highlights) ? page.highlights : [];
  const internalLinks = selectInternalPillarLinks(page.keyword, 4, locale, pageType);
  const updatedLabel = formatDate(page.updatedAt || page.publishedAt, locale);
  const firstPhoto = page.photos?.[0];
  const moroccanTarget = isMoroccanLocation(location);
  const areaServed = !location
    ? [{ "@type": "Country", name: "Morocco" }, "Worldwide"]
    : moroccanTarget
      ? [
          { "@type": "City", name: location, containedInPlace: { "@type": "Country", name: "Morocco" } },
          { "@type": "Country", name: "Morocco" },
        ]
      : [
          { "@type": "Place", name: location },
          { "@type": "Country", name: "Morocco" },
          "Worldwide",
        ];

  const mainEntityId =
    pageType === "article"
      ? `${pageUrl}#article`
      : pageType === "role"
        ? `${pageUrl}#role`
        : `${pageUrl}#service`;

  const mainEntitySchema =
    pageType === "article"
      ? {
          "@type": "Article",
          "@id": mainEntityId,
          headline: page.heading,
          name: page.title,
          description: page.description,
          inLanguage,
          author: { "@id": personId },
          publisher: { "@id": businessId },
          mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
          ...(page.publishedAt ? { datePublished: new Date(page.publishedAt).toISOString() } : {}),
          ...(page.updatedAt ? { dateModified: new Date(page.updatedAt).toISOString() } : {}),
          ...(firstPhoto ? { image: `${siteUrl}${firstPhoto.src}` } : {}),
        }
      : {
          "@type": "Service",
          "@id": mainEntityId,
          name: page.keyword,
          serviceType: page.keyword,
          description: page.description,
          provider: { "@id": businessId },
          areaServed,
          availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: `${siteUrl}/${locale}/contact`,
            availableLanguage: ["fr", "en", "it"],
          },
        };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        inLanguage,
        publisher: { "@id": businessId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Yassine EL MOUSS",
        url: siteUrl,
        telephone: phone,
        address: { "@type": "PostalAddress", addressLocality: "Rabat", addressCountry: "MA" },
        sameAs: ["https://github.com/yelmouss"],
        ...(pageType === "role"
          ? { hasOccupation: { "@type": "Occupation", name: page.keyword } }
          : {}),
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: siteName,
        url: siteUrl,
        image: `${siteUrl}/Mascotte B.png`,
        founder: { "@id": personId },
        telephone: phone,
        address: { "@type": "PostalAddress", addressLocality: "Rabat", addressCountry: "MA" },
        areaServed,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: copy.home, item: `${siteUrl}/${locale}` },
          { "@type": "ListItem", position: 2, name: copy.siteMap, item: `${siteUrl}/${locale}/plan-du-site` },
          { "@type": "ListItem", position: 3, name: page.heading, item: pageUrl },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage,
        isPartOf: { "@id": websiteId },
        ...(pageType === "article"
          ? { mainEntity: { "@id": mainEntityId } }
          : { about: { "@id": mainEntityId } }),
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        ...(page.publishedAt ? { datePublished: new Date(page.publishedAt).toISOString() } : {}),
        ...(page.updatedAt ? { dateModified: new Date(page.updatedAt).toISOString() } : {}),
        ...(firstPhoto ? { primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${firstPhoto.src}` } } : {}),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-geo-summary='true']"],
        },
        significantLink: [
          `${siteUrl}/${locale}/contact`,
          ...resources.map((resource) => resource.url),
        ],
      },
      mainEntitySchema,
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage,
        mainEntity: page.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Container component="main" maxWidth="md" sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 10, md: 14 } }}>
        <Box component="nav" aria-label={copy.breadcrumbAria} sx={{ mb: 3 }}>
          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1} sx={{ typography: "body2", color: "text.secondary" }}>
            <Link href={`/${locale}`} className="text-inherit hover:underline">
              {copy.home}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${locale}/plan-du-site`} className="text-inherit hover:underline">
              {copy.siteMap}
            </Link>
            <span aria-hidden="true">/</span>
            <Typography component="span" variant="body2" color="text.primary">
              {location ? `${page.keyword} · ${location}` : page.keyword}
            </Typography>
          </Stack>
        </Box>

        <Box component="header" sx={{ mb: { xs: 6, md: 8 } }}>
          <Typography variant="overline" color="primary">
            {copy.overline[pageType](page.keyword, location)}
          </Typography>
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.4rem", md: "4rem" }, lineHeight: 1.1, my: 2 }}>
            {page.heading}
          </Typography>
          <Typography data-geo-summary="true" variant="h6" color="text.secondary" sx={{ lineHeight: 1.75, mb: 2.5 }}>
            {renderRichText(page.intro)}
          </Typography>
          {updatedLabel && (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: pageType === "article" ? 0 : 3 }}>
              {copy.updatedPrefix[pageType](updatedLabel, location)}
            </Typography>
          )}
          {pageType !== "article" && (
            <ContactActions
              phone={phone}
              callLabel={`${copy.callPrefix} ${phone}`}
              whatsappLabel={copy.whatsappLabel}
              whatsappMessage={copy.whatsappMessage[pageType](page.keyword, location)}
            />
          )}
        </Box>

        {highlights.length > 0 && (
          <Box
            component="section"
            aria-labelledby="lp-highlights-title"
            data-geo-summary="true"
            sx={{
              mb: { xs: 6, md: 8 },
              p: { xs: 2.5, md: 3.5 },
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              bgcolor: "action.hover",
            }}
          >
            <Typography id="lp-highlights-title" component="h2" variant="h6" sx={{ mb: 1.5, fontWeight: 800 }}>
              {copy.highlightsTitle[pageType](location)}
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, display: "grid", gap: 1 }}>
              {highlights.map((item) => (
                <Typography component="li" key={item} color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>
        )}

        <Box
          component="section"
          aria-label={copy.photosAria}
          sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: { xs: 8, md: 10 } }}
        >
          {page.photos.map((photo, index) => (
            <Box key={`${photo.src}-${index}`} sx={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", borderRadius: 2, bgcolor: "action.hover" }}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized={photo.src.toLowerCase().endsWith(".svg")}
                sizes="(max-width: 600px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </Box>
          ))}
        </Box>

        <Stack spacing={{ xs: 5, md: 7 }}>
          {page.sections.map((section) => (
            <Box component="section" key={section.title}>
              <Typography component="h2" variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
                {section.title}
              </Typography>
              {section.paragraphs.map((paragraph) => (
                <Typography key={paragraph} color="text.secondary" sx={{ lineHeight: 1.85, mb: 2 }}>
                  {renderRichText(paragraph)}
                </Typography>
              ))}
            </Box>
          ))}
        </Stack>

        <Box component="section" aria-labelledby="generated-faq-title" sx={{ mt: { xs: 7, md: 9 } }}>
          <Typography id="generated-faq-title" component="h2" variant="h4" sx={{ mb: 3, fontWeight: 800 }}>
            {copy.faqTitle}
          </Typography>
          <Stack spacing={3}>
            {page.faqs.map(({ question, answer }) => (
              <Box component="article" key={question}>
                <Typography component="h3" variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{question}</Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>{renderRichText(answer)}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {resources.length > 0 && (
          <Box
            component="section"
            aria-labelledby="lp-resources-title"
            sx={{ mt: { xs: 7, md: 9 }, pt: 4, borderTop: 1, borderColor: "divider" }}
          >
            <Typography id="lp-resources-title" component="h2" variant="h5" sx={{ mb: 2, fontWeight: 800 }}>
              {copy.resourcesTitle}
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5, display: "grid", gap: 1.5 }}>
              {resources.map((resource) => (
                <Box component="li" key={resource.url}>
                  <MuiLink href={resource.url} target="_blank" rel="noopener noreferrer" underline="hover" fontWeight={600}>
                    {resource.title}
                  </MuiLink>
                  {resource.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                      {resource.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        <Box
          component="section"
          aria-labelledby="lp-internal-links-title"
          sx={{ mt: 6, pt: 4, borderTop: 1, borderColor: "divider" }}
        >
          <Typography id="lp-internal-links-title" component="h2" variant="h5" sx={{ mb: 2, fontWeight: 800 }}>
            {copy.internalTitle[pageType]}
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.5, display: "grid", gap: 1 }}>
            {internalLinks.map((item) => (
              <Box component="li" key={item.href}>
                <Link href={item.href} className="text-[var(--primary)] hover:underline">
                  {item.label}
                </Link>
              </Box>
            ))}
            {relatedPages.map((related) => {
              const relatedLocale = related.locale || locale;
              return (
                <Box component="li" key={`${relatedLocale}-${related.slug}`}>
                  <Link href={`/${relatedLocale}/article/${related.slug}`} className="text-[var(--primary)] hover:underline">
                    {related.title}
                  </Link>
                </Box>
              );
            })}
            <Box component="li">
              <Link href={`/${locale}/plan-du-site`} className="text-[var(--primary)] hover:underline">
                {copy.allLocalPages}
              </Link>
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <GoogleReviewsSection locale={locale} />
        </Box>

        <Box component="section" sx={{ mt: 6, p: { xs: 3, md: 5 }, borderRadius: 3, bgcolor: "action.hover" }}>
          <Typography component="h2" variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
            {copy.ctaTitle[pageType]}
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
            {copy.ctaBody[pageType]}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <ContactActions
              phone={phone}
              callLabel={`${copy.callPrefix} ${phone}`}
              whatsappLabel={copy.whatsappLabel}
              whatsappMessage={copy.whatsappMessage[pageType](page.keyword, location)}
            />
            <Button href={`/${locale}/contact`} variant="contained">{copy.ctaButton}</Button>
          </Stack>
        </Box>
      </Container>
    </>
  );
}
