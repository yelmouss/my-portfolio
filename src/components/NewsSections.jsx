import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import ThemedChromaGrid from "@/components/ThemedChromaGrid";
import { getNewsSections } from "@/lib/freenews";

const copy = {
  fr: {
    technology: "Actualités tech",
    morocco: "Actualités au Maroc",
    unavailable: "Le flux d’actualités est momentanément indisponible.",
    empty: "Aucune actualité disponible pour le moment.",
    imagesUnavailable: "Certaines photos sont temporairement indisponibles.",
  },
  en: {
    technology: "Technology news",
    morocco: "News from Morocco",
    unavailable: "The news feed is temporarily unavailable.",
    empty: "No news is available right now.",
    imagesUnavailable: "Some photos are temporarily unavailable.",
  },
  ar: {
    technology: "أخبار التكنولوجيا",
    morocco: "أخبار المغرب",
    unavailable: "خلاصة الأخبار غير متاحة مؤقتًا.",
    empty: "لا توجد أخبار متاحة حاليًا.",
    imagesUnavailable: "بعض الصور غير متاحة مؤقتًا.",
  },
};

function NewsFeed({ id, title, feed, locale, labels }) {
  const items = feed.articles.map((article) => {
    const publishedDate = new Date(article.publishedAt);
    const dateLabel = Number.isNaN(publishedDate.getTime())
      ? ""
      : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(publishedDate);

    return {
      image: article.thumbnail || null,
      title: article.title,
      subtitle: [article.publisher, dateLabel].filter(Boolean).join(" · "),
      description: article.summary || "",
      accent: "#A3E635",
      url: `/api/news/${encodeURIComponent(article.uuid)}`,
    };
  });

  return (
    <Box component="section" aria-labelledby={id} sx={{ mb: { xs: 6, md: 8 } }}>
      <Typography id={id} component="h2" variant="h3" fontWeight={800} sx={{ mb: 3 }}>
        {title}
      </Typography>
      {feed.unavailable ? (
        <Typography color="text.secondary" role="status">{labels.unavailable}</Typography>
      ) : feed.articles.length === 0 ? (
        <Typography color="text.secondary">{labels.empty}</Typography>
      ) : (
        <>
          {feed.imagesUnavailable && (
            <Typography color="text.secondary" role="status" sx={{ mb: 2 }}>
              {labels.imagesUnavailable}
            </Typography>
          )}
          <ThemedChromaGrid
            items={items}
            columns={4}
            minCardWidth={220}
            gap={16}
            radius={240}
            softness={0.65}
            grayscale={0.9}
            dim={0.1}
            glow={0.3}
            borderGlow={0.6}
            cardRadius={20}
            aspectRatio="16 / 9"
          />
        </>
      )}
    </Box>
  );
}

export default async function NewsSections({ locale }) {
  const labels = copy[locale] || copy.en;
  const feeds = await getNewsSections(locale);

  return (
    <Box sx={{ mb: { xs: 8, md: 10 } }}>
      <NewsFeed id="technology-news" title={labels.technology} feed={feeds.technology} locale={locale} labels={labels} />
      <NewsFeed id="morocco-news" title={labels.morocco} feed={feeds.morocco} locale={locale} labels={labels} />
    </Box>
  );
}
