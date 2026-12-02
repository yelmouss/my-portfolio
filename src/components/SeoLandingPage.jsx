import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ContactActions from "@/components/ContactActions";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import { siteUrl } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/structured-data";

export default function SeoLandingPage({ page, phone }) {
  const pageUrl = `${siteUrl}/fr/${page.kind === "city" ? "developpeur-web" : "services-maroc"}/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: "fr-MA",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.keyword,
        serviceType: page.keyword,
        provider: { "@type": "Person", name: "Yassine EL MOUSS", url: siteUrl },
        areaServed: page.kind === "city"
          ? { "@type": "City", name: page.place, containedInPlace: { "@type": "Country", name: "Maroc" } }
          : { "@type": "Country", name: "Maroc" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${siteUrl}/fr/contact`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map(([question, answer]) => ({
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
      <Container component="main" maxWidth="md" sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 8, md: 14 } }}>
        <Box component="header" sx={{ mb: { xs: 6, md: 9 } }}>
          <Typography variant="overline" color="primary">
            {page.kind === "city" ? `Développement logiciel — ${page.place}, Maroc` : "Développement logiciel — partout au Maroc"}
          </Typography>
          <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2.5rem", md: "4rem" }, lineHeight: 1.1, my: 2 }}>
            {page.heading}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.75, mb: 3 }}>
            {page.intro}
          </Typography>
          <ContactActions
            phone={phone}
            callLabel={`Appeler ${phone}`}
            whatsappLabel="Écrire sur WhatsApp"
            whatsappMessage={`Bonjour, je souhaite discuter d’un projet ${page.keyword}.`}
          />
        </Box>

        <Box
          component="section"
          aria-label="Photos, projets et technologies"
          sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: { xs: 8, md: 10 } }}
        >
          {page.photos.map((photo) => (
            <Box key={photo.src} sx={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", borderRadius: 2, bgcolor: "action.hover" }}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 100vw, 33vw" style={{ objectFit: "cover" }} />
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
                  {paragraph}
                </Typography>
              ))}
            </Box>
          ))}
        </Stack>

        <Box component="section" aria-labelledby="local-faq-title" sx={{ mt: { xs: 7, md: 9 } }}>
          <Typography id="local-faq-title" component="h2" variant="h4" sx={{ mb: 3, fontWeight: 800 }}>
            Questions fréquentes
          </Typography>
          <Stack spacing={3}>
            {page.faqs.map(([question, answer]) => (
              <Box component="article" key={question}>
                <Typography component="h3" variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{question}</Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>{answer}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <GoogleReviewsSection locale="fr" />
        </Box>

        <Box component="section" sx={{ mt: 6, p: { xs: 3, md: 5 }, borderRadius: 3, bgcolor: "action.hover" }}>
          <Typography component="h2" variant="h4" sx={{ mb: 2, fontWeight: 800 }}>
            Parlons de votre projet
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
            Présentez votre besoin, vos utilisateurs et les fonctions prioritaires. Nous pourrons convenir d’un premier échange pour clarifier le périmètre et les prochaines étapes.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <ContactActions
              phone={phone}
              callLabel={`Appeler ${phone}`}
              whatsappLabel="Écrire sur WhatsApp"
              whatsappMessage={`Bonjour, je souhaite discuter d’un projet ${page.keyword}.`}
            />
            <Button href="/fr/contact" variant="contained">Formulaire de contact</Button>
          </Stack>
        </Box>
      </Container>
    </>
  );
}
