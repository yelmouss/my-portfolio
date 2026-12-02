import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { getNewsSections } from "@/lib/freenews";

const copy = {
  fr: {
    technology: "Actualités tech",
    morocco: "Actualités au Maroc",
    unavailable: "Le flux d’actualités est momentanément indisponible.",
    empty: "Aucune actualité disponible pour le moment.",
    imagesUnavailable: "Certaines photos sont temporairement indisponibles.",
    read: "Lire l’article chez",
    source: "Source",
  },
  en: {
    technology: "Technology news",
    morocco: "News from Morocco",
    unavailable: "The news feed is temporarily unavailable.",
    empty: "No news is available right now.",
    imagesUnavailable: "Some photos are temporarily unavailable.",
    read: "Read the article at",
    source: "Source",
  },
  ar: {
    technology: "أخبار التكنولوجيا",
    morocco: "أخبار المغرب",
    unavailable: "خلاصة الأخبار غير متاحة مؤقتًا.",
    empty: "لا توجد أخبار متاحة حاليًا.",
    imagesUnavailable: "بعض الصور غير متاحة مؤقتًا.",
    read: "اقرأ المقال على",
    source: "المصدر",
  },
};

function NewsFeed({ id, title, feed, locale, labels }) {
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
          <Grid container spacing={2}>
            {feed.articles.map((article) => {
              const publishedDate = new Date(article.publishedAt);
              const formattedDate = Number.isNaN(publishedDate.getTime())
                ? null
                : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(publishedDate);

              return (
                <Grid key={article.uuid} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card component="article" variant="outlined" sx={{ height: "100%" }}>
                    {article.thumbnail && (
                      <Box
                        component="img"
                        src={article.thumbnail}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        sx={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }}
                      />
                    )}
                    <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1.5 }}>
                      <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1}>
                        {article.publisher && <Chip size="small" label={article.publisher} />}
                        {formattedDate && (
                          <Typography component="time" dateTime={article.publishedAt} variant="caption" color="text.secondary">
                            {formattedDate}
                          </Typography>
                        )}
                      </Stack>
                      <Typography component="h3" variant="h6" fontWeight={700}>
                        <Link
                          href={`/api/news/${encodeURIComponent(article.uuid)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          color="inherit"
                          underline="hover"
                        >
                          {article.title}
                          <span className="sr-only"> — {labels.read} {article.publisher || labels.source}</span>
                        </Link>
                      </Typography>
                      {article.summary && (
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                          {article.summary}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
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
