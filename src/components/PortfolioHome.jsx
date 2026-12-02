"use client";

import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import CodeRounded from "@mui/icons-material/CodeRounded";
import DesktopWindowsRounded from "@mui/icons-material/DesktopWindowsRounded";
import PhoneAndroidRounded from "@mui/icons-material/PhoneAndroidRounded";
import WebRounded from "@mui/icons-material/WebRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";

import TechText from "@/components/TechText";
import AdBanner from "@/components/AdBanner";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import ScrambledText from "@/components/ScrambledText";
import ScrollReveal from "@/components/ScrollReveal";
import dynamic from "next/dynamic";
import LazyOnView from "@/components/LazyOnView";

const CircularCarousel = dynamic(() => import("@/components/CircularCarousel"), { ssr: false });
const FlexCarousel = dynamic(() => import("@/components/FlexCarousel"), { ssr: false });
const HorizontalApproach = dynamic(() => import("@/components/HorizontalApproach"));
const ExpertiseCards = dynamic(() => import("@/components/ExpertiseCards"));
const GridScan = dynamic(() => import("@/components/GridScan"), { ssr: false });
const ChromaGrid = dynamic(() => import("@/components/ChromaGrid"), { ssr: false });
import { useColorMode } from "@/components/ThemeRegistry";
import PortfolioDock from "@/components/PortfolioDock";
import ContactActions from "@/components/ContactActions";
import { Link } from "@/i18n/navigation";

const services = [
  { icon: CodeRounded, key: "webApps" },
  { icon: WebRounded, key: "webPlatforms" },
  { icon: PhoneAndroidRounded, key: "mobile" },
  { icon: DesktopWindowsRounded, key: "desktop" },
];

const servicePaths = {
  webApps: "applications-sur-mesure",
  webPlatforms: "plateformes-web",
  mobile: "application-mobile",
  desktop: "application-desktop",
};

export default function PortfolioHome({ locale, messages, techNews, children }) {
  const theme = useColorMode();
  const t = (key) =>
    key.split(".").reduce((value, part) => value?.[part], messages.home);
  const content = messages.home;
  const projects = messages.projects;
  const stack = messages.stack;
  const techNewsItems = (techNews?.articles || [])
    .filter((article) => article.thumbnail)
    .map((article) => {
      const publishedDate = new Date(article.publishedAt);
      const dateLabel = Number.isNaN(publishedDate.getTime())
        ? ""
        : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(publishedDate);

      return {
        image: article.thumbnail,
        alt: article.title,
        title: article.title,
        subtitle: [article.publisher, dateLabel].filter(Boolean).join(" · "),
        accent: theme.mode === "dark" ? "#A3E635" : "#4D7C0F",
        url: article.url || `/api/news/${encodeURIComponent(article.uuid)}`,
      };
    });
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100vw",
        overflowX: "clip",
        py: { xs: 2, md: 4 },
        background:
          theme.mode === "dark"
            ? "radial-gradient(circle at 50% 36%, rgba(163, 230, 53, 0.1), transparent 24%), radial-gradient(circle at 8% 78%, rgba(163, 230, 53, 0.045), transparent 22%), radial-gradient(circle at 92% 8%, rgba(163, 230, 53, 0.035), transparent 20%), transparent"
            : "radial-gradient(circle at 50% 36%, rgba(101, 163, 13, 0.08), transparent 24%), radial-gradient(circle at 8% 78%, rgba(101, 163, 13, 0.035), transparent 22%), radial-gradient(circle at 92% 8%, rgba(101, 163, 13, 0.03), transparent 20%), transparent",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg">
        <PortfolioDock locale={locale} messages={messages} />
        {/* <Stack
          sx={{
            mb: { xs: 7, md: 12 },
            pt: { xs: 8, md: 6 },
            alignItems: "flex-start",
            textAlign: "left",
          }}
        >
          <Typography variant="h6" fontWeight={800} letterSpacing="-0.04em">
            yelmouss<span style={{ color: theme.mode === "dark" ? "#A3E635" : "#4D7C0F" }}>.</span>
          </Typography>
        </Stack> */}

        <Box
          component="section"
          sx={{
            mb: { xs: 10, md: 16 },
            width: "100vw",
            maxWidth: "100vw",
            marginLeft: "calc((100% - 100vw) / 2)",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            position: "relative",
            isolation: "isolate",
            overflow: "hidden",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              zIndex: 0,
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: theme.mode === "dark" ? 0.46 : 0.38,
              pointerEvents: "none",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 12%, #000 78%, transparent 100%)",
            }}
          >
            <GridScan
              linesColor={theme.mode === "dark" ? "#3f4a32" : "#a8b598"}
              scanColor={theme.mode === "dark" ? "#a3e635" : "#4d7c0f"}
              cells={8}
              depth={3}
              scanDuration={3}
              scanDelay={1.8}
              lineThickness={1}
              depthFade={0.72}
              shading={0.45}
              reflection={0.15}
              points
              scanDirection="pingpong"
              scanWidth={0.8}
              trail={0.45}
              glow={0.35}
              parallax={0.8}
              autoScan
              interactive
              clickEffect="ping"
              enableWebcam={false}
              intro
              lightMode={theme.mode === "light"}
              dpr={0.85}
              style={{ width: "100%", height: "100%" }}
            />
          </Box>
          <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 } }}>
            <Box sx={{ position: "relative", zIndex: 1, maxWidth: 900 }}>
              <Box
                sx={{
                  width: "100%",
                  height: { xs: 82, md: 108 },
                  mb: 1,
                  color: theme.mode === "dark" ? "#FFFFFF" : "text.primary",
                  textAlign: "left",
                }}
              >
                <TechText
                  text="Yelmouss"
                  align="left"
                  fontWeight={900}
                  fontSize={150}
                  reveal="letter"
                  specks={15}
                  intro="none"
                  clickKick
                  guides={false}
                  accentColor="currentColor"
                  color={theme.mode === "dark" ? "#FFFFFF" : "text.primary"}
                  selection
                  labels
                  draggable
                  sweep
                />
              </Box>
              <Chip
                label={t("eyebrow")}
                color="primary"
                variant="contained"
                sx={{ mb: 1 }}
              />
              <Typography
                component="h1"
                variant="h1"
                sx={{
                  fontSize: { xs: "2.9rem", md: "4.5rem" },
                  lineHeight: 1.05,
                  mb: 2,
                  textAlign: "left",
                }}
              >
                <ScrambledText
                  duration={1.8}
                  speed={0.35}
                  scrambleChars=".:/\\*+"
                  effect="scramble"
                  intro
                  className="hero-scrambled-segment"
                >
                  {t("title")}
                </ScrambledText>
              </Typography>
              <Typography
                component="p"
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 680, lineHeight: 1.7, mb: 4 }}
              >
                {t("description")}
              </Typography>
              <Stack
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Button
                  component={Link}
                  href="/contact"
                  title={t("cta")}
                  variant="contained"
                  endIcon={<ArrowOutwardRounded />}
                >
                  {t("cta")}
                </Button>
                <Button
                  component={Link}
                  href="/about"
                  title={messages.nav.about}
                  variant="outlined"
                  endIcon={<ArrowOutwardRounded />}
                >
                  {messages.nav.about}
                </Button>
              </Stack>
            </Box>
          </Box>
        </Box>

        <Box component="section" sx={{ mb: { xs: 10, md: 16 }, maxWidth: 820 }}>
          <Typography variant="overline" color="primary">{t("introductionEyebrow")}</Typography>
          <ScrollReveal
            mode="scrub"
            splitBy="words"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            baseRotation={0}
            enableBlur
            blurStrength={2}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="introduction-title-reveal"
            textClassName="introduction-title-text"
          >
            {t("introductionTitle")}
          </ScrollReveal>
          {content.introductionParagraphs.map((paragraph) => (
            <ScrollReveal
              key={paragraph}
              mode="scrub"
              splitBy="words"
              effect="rise"
              highlightColor={theme.mode === "dark" ? "#A3E635" : "#4D7C0F"}
              baseOpacity={0.12}
              baseOffset={20}
              baseRotation={0}
              enableBlur
              blurStrength={3}
              stagger={0.06}
              smoothing={0.45}
              containerClassName="introduction-reveal"
            >
              {paragraph}
            </ScrollReveal>
          ))}
        </Box>

        <ExpertiseCards
          items={{
            eyebrow: t("servicesEyebrow"),
            title: t("servicesTitle"),
            cards: services.map(({ icon: Icon, key }) => ({
              icon: Icon,
              title: t(`services.${key}.title`),
              description: t(`services.${key}.description`),
              href: `/${servicePaths[key]}`,
            })),
          }}
        />

        <HorizontalApproach
          items={{
            eyebrow: t("methodEyebrow"),
            title: t("methodTitle"),
            cards: messages.home.method.map((item, index) => ({
              number: `0${index + 1}`,
              title: item.title,
              description: item.description,
            })),
          }}
        />

        <Box component="section" data-projects-section sx={{ mb: { xs: 10, md: 16 } }}>
          <Typography variant="overline" color="primary">
            {t("selectedWorkEyebrow")}
          </Typography>
          <Stack
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              gap: 2,
              mb: 4,
            }}
          >
            <ScrollReveal
              as="h2"
              mode="scrub"
              effect="rise"
              baseOpacity={0.12}
              baseOffset={24}
              stagger={0.08}
              smoothing={0.45}
              containerClassName="section-title-reveal"
            >
              {t("selectedWorkTitle")}
          </ScrollReveal>
          </Stack>
          <Box
            sx={{
              position: "relative",
              height: { xs: 300, sm: 350, md: 500 },
              overflow: "hidden",
              background: "transparent",
              "& .flex-carousel": {
                width: "100%",
                height: "100%",
              },
              "& .circular-carousel__caption, & .flex-carousel__caption": {
                bottom: { xs: 18, md: 26 },
                textShadow: "0 2px 18px rgba(0,0,0,0.7)",
              },
              "& .circular-carousel__title, & .flex-carousel__title": {
                fontSize: { xs: "1rem", md: "1.15rem" },
                fontWeight: 700,
              },
              "& .circular-carousel__subtitle, & .flex-carousel__subtitle": {
                color: theme.mode === "dark" ? "#A3E635" : "#4D7C0F",
                opacity: 1,
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              },
            }}
          >
            <LazyOnView>
            <CircularCarousel
              items={projects.map((project) => ({
                src: project.image,
                alt: project.title,
                title: project.title,
                subtitle: project.type,
                project,
              }))}
              onItemClick={(item) => {
                if (item.project?.demo) window.open(item.project.demo, "_blank", "noopener,noreferrer");
              }}
              preset="cylinder"
              intro="rise"
              cardWidth={260}
              aspectRatio={1.1}
              speed={10}
              captions
              gap={12}
              tilt={-5}
              curve={1}
              perspective={2500}
              autoplay="drift"
              interval={4}
              direction="left"
              momentum={0.65}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.24}
              stretch={0.35}
              fadeColor={theme.mode === "dark" ? "#0A0A0D" : "#F1E9D2"}
              depthFade={0.35}
              innerShade={0.12}
              cornerRadius={18}
            />
            </LazyOnView>
          </Box>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {projects.map((project) => (
              <Grid key={project.slug} size={{ xs: 12, sm: 6 }}>
                <Card variant="outlined" sx={{ height: "100%" }}>
                  <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", height: "100%", gap: 1.5 }}>
                    <Typography component="h3" variant="h6" fontWeight={800}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {project.description}
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                      {project.stack.map((technology) => (
                        <Chip key={technology} size="small" label={technology} variant="outlined" />
                      ))}
                    </Box>
                    {project.demo && (
                      <Button
                        href={project.demo}
                        title={`${project.title} – ${content.projectLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        endIcon={<ArrowOutwardRounded />}
                        sx={{ mt: "auto", px: 0 }}
                      >
                        {content.projectLink}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box component="section" data-stack-section sx={{ mb: { xs: 8, md: 10 }, maxWidth: { xs: 820, md: 1080 }, mx: "auto" }}>
          <Typography variant="overline" color="primary">{stack.eyebrow}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {stack.title}
          </ScrollReveal>
          <Box
            sx={{
              width: "100%",
              height: { xs: 350, sm: 400, md: 440 },
              mx: "auto",
              overflow: "hidden",
              px: { xs: 0.5, md: 1 },
              py: { xs: 0.5, md: 1 },
              border: "1px solid",
              borderColor: theme.mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.1)",
              borderRadius: 3,
              background: theme.mode === "dark" ? "rgba(255,255,255,0.025)" : "rgba(248,242,227,0.72)",
              boxShadow: theme.mode === "dark" ? "0 18px 60px rgba(0,0,0,0.18)" : "0 18px 60px rgba(15,23,42,0.08)",
              "& .flex-carousel": {
                width: "100%",
                height: "100%",
              },
              "& .flex-carousel__caption": {
                bottom: { xs: 18, md: 26 },
                textShadow: "0 2px 18px rgba(0,0,0,0.7)",
              },
              "& .flex-carousel__title": {
                fontSize: { xs: "1rem", md: "1.15rem" },
                fontWeight: 700,
              },
              "& .flex-carousel__subtitle": {
                color: theme.mode === "dark" ? "#A3E635" : "#4D7C0F",
                opacity: 1,
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              },
            }}
          >
            <LazyOnView>
            <FlexCarousel
              items={[...stack.languages, ...stack.frameworks, ...stack.databases, ...stack.tools].map((technology) => ({
                src: technology.image,
                alt: technology.name,
                title: technology.name,
                subtitle: technology.description,
                technology,
              }))}
              preset="liquid"
              intro="rise"
              cardHeight={0.38}
              gap={8}
              squeeze={0.12}
              focusOnClick
              captions
              fit="natural"
              radius={999}
              lensWidth={0.82}
              lensHeight={1.08}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay={false}
              interval={4}
              captureWheel
            />
            </LazyOnView>
          </Box>
        </Box>

        <GoogleReviewsSection locale={locale} />

        <Box component="section" sx={{ mb: { xs: 10, md: 16 }, maxWidth: 900 }}>
          <Typography variant="overline" color="primary">{t("servicesDetailEyebrow")}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {t("servicesDetailTitle")}
          </ScrollReveal>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 5 }}>{t("servicesDetailIntro")}</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, auto)" }, justifyContent: { md: "start" }, gap: 1.5, mb: 5 }}>
            {[
              ["webApps", "applications-sur-mesure"],
              ["webPlatforms", "plateformes-web"],
              ["mobile", "application-mobile"],
              ["desktop", "application-desktop"],
            ].map(([key, path]) => (
              <Button key={path} component={Link} href={`/${path}`} title={content.servicePageLinks[key]} variant="outlined" sx={{ textAlign: "center", lineHeight: 1.4, py: 1.25, minWidth: 0 }}>
                {content.servicePageLinks[key]}
              </Button>
            ))}
          </Box>
          <Stack spacing={5}>
            {content.servicesDetail.map((service) => (
              <Box key={service.title} component="article">
                <Typography component="h3" variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>
                  {service.title}
                </Typography>
                {service.paragraphs.map((paragraph) => (
                  <Typography key={paragraph} color="text.secondary" sx={{ lineHeight: 1.8, mb: 1.5 }}>
                    {paragraph}
                  </Typography>
                ))}
              </Box>
            ))}
          </Stack>
        </Box>

        <Box component="section" sx={{ mb: { xs: 10, md: 16 }, maxWidth: 820 }}>
          <Typography variant="overline" color="primary">{t("locationEyebrow")}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {t("locationTitle")}
          </ScrollReveal>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>{t("locationDescription")}</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>{t("locationExtra")}</Typography>
          <Button component={Link} href="/contact" title={t("locationCta")} variant={<ArrowOutwardRounded />}>{t("locationCta")}</Button>
        </Box>

        <Box component="section" sx={{ mb: { xs: 10, md: 16 }, maxWidth: 820 }}>
          <Typography variant="overline" color="primary">{t("faqEyebrow")}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {t("faqTitle")}
          </ScrollReveal>
          {content.faq.map((item) => (
            <Accordion key={item.question} disableGutters elevation={0} sx={{ bgcolor: "transparent", borderBottom: 1, borderColor: "divider", "&:before": { display: "none" } }}>
              <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                <Typography fontWeight={600}>{item.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>{item.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        <Box component="section" aria-label={t("techNewsTitle")} sx={{ mb: { xs: 10, md: 16 } }}>
          <Typography variant="overline" color="primary">{t("techNewsEyebrow")}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {t("techNewsTitle")}
          </ScrollReveal>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
            {t("techNewsDescription")}
          </Typography>
          {techNewsItems.length > 0 ? (
            <ChromaGrid
              items={techNewsItems}
              columns={3}
              minCardWidth={220}
              gap={16}
              radius={240}
              softness={0.65}
              grayscale={0.9}
              dim={0.1}
              glow={0.3}
              borderGlow={0.6}
              cardRadius={20}
              aspectRatio="4 / 3"
              theme={theme.mode}
            />
          ) : (
            <Typography role="status" color="text.secondary">{t("techNewsEmpty")}</Typography>
          )}
          <Button component={Link} href="/blog" variant="outlined" sx={{ mt: 3 }}>
            {t("techNewsMore")}
          </Button>
        </Box>

        <AdBanner />

        <Divider sx={{ mb: 6 }} />
        <Box
          component="section"
          sx={{ borderTop: 1, borderColor: "divider", pt: 5, pb: 3 }}
        >
          <Typography variant="overline" color="primary">{t("closingEyebrow")}</Typography>
          <ScrollReveal
            as="h2"
            mode="scrub"
            effect="rise"
            baseOpacity={0.12}
            baseOffset={24}
            stagger={0.08}
            smoothing={0.45}
            containerClassName="section-title-reveal"
          >
            {t("closingTitle")}
          </ScrollReveal>
          <Typography color="text.secondary" sx={{ maxWidth: 680, mb: 3 }}>
            {t("closingDescription")}
          </Typography>
          <Stack spacing={2} alignItems={{ xs: "stretch", sm: "flex-start" }}>
            <Button
              component={Link}
              href="/contact"
              title={t("cta")}
              variant="contained"
              endIcon={<ArrowOutwardRounded />}
            >
              {t("cta")}
            </Button>
            <ContactActions
              phone={messages.profile.phone}
              callLabel={`${messages.nav.call} ${messages.profile.phone}`}
              whatsappLabel={messages.nav.whatsapp}
              whatsappMessage={messages.nav.whatsappMessage}
            />
          </Stack>
        </Box>
        {children}
      </Container>
    </Box>
  );
}
