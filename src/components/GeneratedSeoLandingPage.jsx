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
import { siteName, siteUrl } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data";

const MARKDOWN_LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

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

function formatDateFr(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function GeneratedSeoLandingPage({ page, phone, relatedPages = [] }) {
  const pageUrl = `${siteUrl}/fr/article/${page.slug}`;
  const personId = `${siteUrl}/#person`;
  const businessId = `${siteUrl}/#business`;
  const websiteId = `${siteUrl}/#website`;
  const resources =
    Array.isArray(page.resources) && page.resources.length > 0
      ? page.resources
      : selectFallbackDocResources(page.keyword, 4);
  const highlights = Array.isArray(page.highlights) ? page.highlights : [];
  const internalLinks = selectInternalPillarLinks(page.keyword, 4);
  const updatedLabel = formatDateFr(page.updatedAt || page.publishedAt);
  const firstPhoto = page.photos?.[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        inLanguage: "fr-MA",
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
        areaServed: [
          { "@type": "City", name: page.location, containedInPlace: { "@type": "Country", name: "Maroc" } },
          { "@type": "Country", name: "Maroc" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${siteUrl}/fr` },
          { "@type": "ListItem", position: 2, name: "Plan du site", item: `${siteUrl}/fr/plan-du-site` },
          { "@type": "ListItem", position: 3, name: page.heading, item: pageUrl },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: "fr-MA",
        isPartOf: { "@id": websiteId },
        about: { "@id": `${pageUrl}#service` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        ...(page.publishedAt ? { datePublished: new Date(page.publishedAt).toISOString() } : {}),
        ...(page.updatedAt ? { dateModified: new Date(page.updatedAt).toISOString() } : {}),
        ...(firstPhoto ? { primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${firstPhoto.src}` } } : {}),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-geo-summary='true']"],
        },
        significantLink: [
          `${siteUrl}/fr/contact`,
          ...resources.map((resource) => resource.url),
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.keyword,
        serviceType: page.keyword,
        description: page.description,
        provider: { "@id": businessId },
        areaServed: [
          { "@type": "City", name: page.location, containedInPlace: { "@type": "Country", name: "Maroc" } },
          { "@type": "Country", name: "Maroc" },
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${siteUrl}/fr/contact`,
          availableLanguage: ["fr", "en", "ar"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: "fr-MA",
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
        <Box component="nav" aria-label="Fil d’Ariane" sx={{ mb: 3 }}>
          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1} sx={{ typography: "body2", color: "text.secondary" }}>
            <Link href="/fr" className="text-inherit hover:underline">
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/fr/plan-du-site" className="text-inherit hover:underline">
              Plan du site
            </Link>
            <span aria-hidden="true">/</span>
            <Typography component="span" variant="body2" color="text.primary">
              {page.keyword} · {page.location}
            </Typography>
          </Stack>
        </Box>

        <Box component="header" sx={{ mb: { xs: 6, md: 8 } }}>
          <Typography variant="overline" color="primary">
            {page.keyword} · {page.location}, Maroc
          </Typography>
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.4rem", md: "4rem" }, lineHeight: 1.1, my: 2 }}>
            {page.heading}
          </Typography>
          <Typography data-geo-summary="true" variant="h6" color="text.secondary" sx={{ lineHeight: 1.75, mb: 2.5 }}>
            {renderRichText(page.intro)}
          </Typography>
          {updatedLabel && (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 3 }}>
              Mis à jour le {updatedLabel} · Intervention à {page.location} et partout au Maroc
            </Typography>
          )}
          <ContactActions
            phone={phone}
            callLabel={`Appeler ${phone}`}
            whatsappLabel="Écrire sur WhatsApp"
            whatsappMessage={`Bonjour, je souhaite discuter d’un projet ${page.keyword} à ${page.location}.`}
          />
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
              En bref : points clés ({page.location})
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
          aria-label="Photos, projets et technologies"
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
            Questions fréquentes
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
              Documentation et ressources techniques de référence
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
            Services et pages complémentaires
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.5, display: "grid", gap: 1 }}>
            {internalLinks.map((item) => (
              <Box component="li" key={item.href}>
                <Link href={item.href} className="text-[var(--primary)] hover:underline">
                  {item.label}
                </Link>
              </Box>
            ))}
            {relatedPages.map((related) => (
              <Box component="li" key={related.slug}>
                <Link href={`/fr/article/${related.slug}`} className="text-[var(--primary)] hover:underline">
                  {related.title}
                </Link>
              </Box>
            ))}
            <Box component="li">
              <Link href="/fr/plan-du-site" className="text-[var(--primary)] hover:underline">
                Toutes les pages locales et services (Plan du site)
              </Link>
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <GoogleReviewsSection locale="fr" />
        </Box>

        <Box component="section" sx={{ mt: 6, p: { xs: 3, md: 5 }, borderRadius: 3, bgcolor: "action.hover" }}>
          <Typography component="h2" variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
            Parlons de votre projet
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
            Présentez votre besoin et les fonctions prioritaires. Nous pourrons convenir d’un premier échange pour clarifier le périmètre et les prochaines étapes.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <ContactActions
              phone={phone}
              callLabel={`Appeler ${phone}`}
              whatsappLabel="Écrire sur WhatsApp"
              whatsappMessage={`Bonjour, je souhaite discuter d’un projet ${page.keyword} à ${page.location}.`}
            />
            <Button href="/fr/contact" variant="contained">Formulaire de contact</Button>
          </Stack>
        </Box>
      </Container>
    </>
  );
}
