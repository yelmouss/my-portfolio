"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import NewspaperRounded from "@mui/icons-material/NewspaperRounded";
import PublicRounded from "@mui/icons-material/PublicRounded";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import TerminalRounded from "@mui/icons-material/TerminalRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ThemedChromaGrid from "@/components/ThemedChromaGrid";

const PAGE_SIZE = 5;
const FALLBACK_MASCOT = "/Inverted Black-and-White Cartoon Avatar.png";

const copy = {
  fr: {
    allTab: "Toutes les actus",
    technology: "Actualités tech",
    morocco: "Actualités au Maroc",
    loadedCount: (count) => `${count} article${count > 1 ? "s" : ""} affiché${count > 1 ? "s" : ""}`,
    loadMore: "Afficher plus",
    loadingMore: "Chargement...",
    endOfFeed: "Vous avez parcouru toutes les actualités disponibles pour ce flux.",
    loadError: "Impossible de charger davantage d’actualités pour le moment.",
    retry: "Réessayer",
    readArticle: "Lire l’article",
    unavailable: "Le flux d’actualités est momentanément indisponible.",
    empty: "Aucune actualité disponible pour le moment.",
    rateLimitedNote: "Certains aperçus affichent la mascotte Yelmouss en raison d’une limitation temporaire de l’API.",
  },
  en: {
    allTab: "All news",
    technology: "Technology news",
    morocco: "News from Morocco",
    loadedCount: (count) => `${count} article${count === 1 ? "" : "s"} shown`,
    loadMore: "Show more",
    loadingMore: "Loading...",
    endOfFeed: "You have reached the end of available articles for this feed.",
    loadError: "Unable to load more articles right now.",
    retry: "Retry",
    readArticle: "Read article",
    unavailable: "The news feed is temporarily unavailable.",
    empty: "No news is available right now.",
    rateLimitedNote: "Some previews display the Yelmouss mascot due to a temporary API rate limit.",
  },
  it: {
    allTab: "Tutte le notizie",
    technology: "Notizie tech",
    morocco: "Notizie dal Marocco",
    loadedCount: (count) => `${count} articol${count === 1 ? "o" : "i"} mostrat${count === 1 ? "o" : "i"}`,
    loadMore: "Mostra altri",
    loadingMore: "Caricamento...",
    endOfFeed: "Hai raggiunto la fine delle notizie disponibili per questo feed.",
    loadError: "Impossibile caricare altri articoli al momento.",
    retry: "Riprova",
    readArticle: "Leggi l'articolo",
    unavailable: "Il feed delle notizie è temporaneamente non disponibile.",
    empty: "Nessuna notizia disponibile al momento.",
    rateLimitedNote: "Alcune anteprime mostrano la mascotte Yelmouss a causa di un limite temporaneo dell'API.",
  },
};

function buildInitialState(feed) {
  const articles = Array.isArray(feed?.articles) ? feed.articles : [];
  return {
    articles,
    nextOffset: typeof feed?.nextOffset === "number" ? feed.nextOffset : articles.length,
    hasMore: Boolean(feed?.hasMore),
    unavailable: Boolean(feed?.unavailable),
    rateLimited: Boolean(feed?.rateLimited),
    loading: false,
    error: false,
  };
}

function NewsSkeletonCards({ count = PAGE_SIZE }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        mt: 2.5,
        display: "grid",
        gap: "18px",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
        },
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Box
          key={`skeleton-${index}`}
          sx={{
            p: 1,
            borderRadius: "20px",
            border: 1,
            borderColor: "divider",
            bgcolor: "color-mix(in srgb, var(--card) 72%, transparent)",
          }}
        >
          <Skeleton
            variant="rounded"
            sx={{ width: "100%", height: "auto", aspectRatio: "16 / 9", borderRadius: "12px", mb: 1.5 }}
          />
          <Box sx={{ px: 1, pb: 1 }}>
            <Skeleton variant="text" width="88%" height={24} />
            <Skeleton variant="text" width="60%" height={18} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="95%" height={16} />
            <Skeleton variant="text" width="76%" height={16} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

function FeedSection({
  id,
  feedKey,
  title,
  icon: Icon,
  state,
  labels,
  infiniteMode,
  onLoadMore,
}) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!infiniteMode || !state.hasMore || state.loading || state.error || state.unavailable) {
      return undefined;
    }

    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onLoadMore(feedKey);
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [infiniteMode, feedKey, state.hasMore, state.loading, state.error, state.unavailable, onLoadMore]);

  const items = state.articles.map((article) => ({
    key: article.uuid,
    image: article.thumbnail || null,
    alt: article.title,
    title: article.title,
    subtitle: [article.publisher, article.dateLabel].filter(Boolean).join(" · "),
    description: article.summary || "",
    ctaLabel: labels.readArticle,
    url: article.url || `/api/news/${encodeURIComponent(article.uuid)}`,
  }));

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-heading`}
      sx={{
        mb: { xs: 6, md: 8 },
        p: { xs: 2, sm: 3, md: 3.5 },
        borderRadius: 4,
        border: 1,
        borderColor: "divider",
        bgcolor: "color-mix(in srgb, var(--card) 38%, transparent)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        gap={1.5}
        sx={{ mb: 3 }}
      >
        <Stack direction="row" alignItems="center" gap={1.25}>
          <Box
            aria-hidden="true"
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2.5,
              display: "grid",
              placeItems: "center",
              bgcolor: "color-mix(in srgb, var(--primary) 14%, transparent)",
              color: "primary.main",
              border: 1,
              borderColor: "color-mix(in srgb, var(--primary) 28%, transparent)",
            }}
          >
            <Icon fontSize="small" />
          </Box>
          <Typography
            id={`${id}-heading`}
            component="h2"
            variant="h4"
            fontWeight={800}
            sx={{ fontSize: { xs: "1.45rem", md: "1.9rem" } }}
          >
            {title}
          </Typography>
        </Stack>

        {!state.unavailable && state.articles.length > 0 && (
          <Chip
            size="small"
            label={labels.loadedCount(state.articles.length)}
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        )}
      </Stack>

      {state.unavailable ? (
        <Box sx={{ py: 3 }}>
          <Typography color="text.secondary" role="status" sx={{ mb: 2 }}>
            {labels.unavailable}
          </Typography>
          <Button
            variant="outlined"
            onClick={() => onLoadMore(feedKey, { reset: true })}
            sx={{ gap: 1 }}
          >
            <RefreshRounded fontSize="small" aria-hidden="true" />
            <span>{labels.retry}</span>
          </Button>
        </Box>
      ) : state.articles.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 2 }}>
          {labels.empty}
        </Typography>
      ) : (
        <>
          {state.rateLimited && (
            <Typography variant="body2" color="text.secondary" role="status" sx={{ mb: 2 }}>
              {labels.rateLimitedNote}
            </Typography>
          )}

          <ThemedChromaGrid
            items={items}
            columns={3}
            minCardWidth={250}
            gap={18}
            radius={240}
            softness={0.65}
            grayscale={0.85}
            dim={0.1}
            glow={0.32}
            borderGlow={0.65}
            cardRadius={20}
            aspectRatio="16 / 9"
            fallbackImage={FALLBACK_MASCOT}
            multilineTitle
          />

          {state.loading && <NewsSkeletonCards count={PAGE_SIZE} />}

          {infiniteMode && state.hasMore && (
            <Box ref={sentinelRef} aria-hidden="true" sx={{ height: 4, width: "100%", mt: 1 }} />
          )}

          <Stack
            alignItems="center"
            spacing={1.5}
            sx={{ mt: 3.5, pt: 2.5, borderTop: 1, borderColor: "divider" }}
          >
            {state.error && (
              <Typography variant="body2" color="error" role="alert">
                {labels.loadError}
              </Typography>
            )}

            {state.hasMore ? (
              <Button
                variant={state.error ? "contained" : "outlined"}
                color="primary"
                disabled={state.loading}
                onClick={() => onLoadMore(feedKey)}
                sx={{
                  gap: 1,
                  borderRadius: 999,
                  px: 3,
                  py: 1.1,
                  fontWeight: 700,
                }}
              >
                {state.loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : state.error ? (
                  <RefreshRounded fontSize="small" aria-hidden="true" />
                ) : (
                  <ExpandMoreRounded fontSize="small" aria-hidden="true" />
                )}
                <span>
                  {state.loading
                    ? labels.loadingMore
                    : state.error
                      ? labels.retry
                      : labels.loadMore}
                </span>
              </Button>
            ) : (
              <Typography variant="body2" color="text.secondary" role="status">
                {labels.endOfFeed}
              </Typography>
            )}
          </Stack>
        </>
      )}
    </Box>
  );
}

export default function NewsExplorer({ locale, initialFeeds }) {
  const labels = copy[locale] || copy.en;
  const [activeView, setActiveView] = useState("all");
  const [feeds, setFeeds] = useState(() => ({
    technology: buildInitialState(initialFeeds?.technology),
    morocco: buildInitialState(initialFeeds?.morocco),
  }));
  const inFlightRef = useRef(new Set());
  const feedsRef = useRef(feeds);

  useEffect(() => {
    feedsRef.current = feeds;
  }, [feeds]);

  const loadMore = useCallback(
    async (feedKey, options = {}) => {
      if (inFlightRef.current.has(feedKey)) return;

      const current = feedsRef.current[feedKey];
      const offset = options.reset ? 0 : current.nextOffset;
      if (!options.reset && !current.hasMore) return;

      inFlightRef.current.add(feedKey);
      setFeeds((prev) => ({
        ...prev,
        [feedKey]: {
          ...prev[feedKey],
          loading: true,
          error: false,
        },
      }));

      try {
        const params = new URLSearchParams({
          feed: feedKey,
          locale,
          offset: String(offset),
          limit: String(PAGE_SIZE),
        });
        const response = await fetch(`/api/news?${params.toString()}`, {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload = await response.json();
        const incoming = Array.isArray(payload.articles) ? payload.articles : [];

        setFeeds((prev) => {
          const previous = prev[feedKey];
          const baseArticles = options.reset ? [] : previous.articles;
          const seen = new Set(baseArticles.map((article) => article.uuid));
          const uniqueIncoming = incoming.filter((article) => article?.uuid && !seen.has(article.uuid));
          const nextArticles = [...baseArticles, ...uniqueIncoming];
          const nextOffset =
            typeof payload.nextOffset === "number"
              ? payload.nextOffset
              : offset + incoming.length;

          return {
            ...prev,
            [feedKey]: {
              articles: nextArticles,
              nextOffset,
              hasMore: incoming.length > 0 && Boolean(payload.hasMore),
              unavailable: Boolean(payload.unavailable) && nextArticles.length === 0,
              rateLimited: Boolean(previous.rateLimited || payload.rateLimited),
              loading: false,
              error: false,
            },
          };
        });
      } catch {
        setFeeds((prev) => ({
          ...prev,
          [feedKey]: {
            ...prev[feedKey],
            loading: false,
            error: true,
          },
        }));
      } finally {
        inFlightRef.current.delete(feedKey);
      }
    },
    [locale],
  );

  const showTechnology = activeView === "all" || activeView === "technology";
  const showMorocco = activeView === "all" || activeView === "morocco";

  const tabs = [
    { key: "all", label: labels.allTab, icon: NewspaperRounded },
    {
      key: "technology",
      label: labels.technology,
      count: feeds.technology.articles.length,
      icon: TerminalRounded,
    },
    {
      key: "morocco",
      label: labels.morocco,
      count: feeds.morocco.articles.length,
      icon: PublicRounded,
    },
  ];

  return (
    <Box id="news-hub" sx={{ mb: { xs: 8, md: 10 } }}>
      <Box
        sx={{
          mb: 4,
          p: { xs: 1.5, md: 2 },
          borderRadius: 3.5,
          border: 1,
          borderColor: "color-mix(in srgb, var(--primary) 24%, var(--border))",
          bgcolor: "color-mix(in srgb, var(--card) 52%, transparent)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <Stack direction={{ xs: "column", sm: "row" }} flexWrap="wrap" alignItems={{ xs: "stretch", sm: "center" }} gap={1}>
          {tabs.map(({ key, label, count, icon: TabIcon }) => {
            const active = activeView === key;
            return (
              <Button
                key={key}
                variant={active ? "contained" : "outlined"}
                color="primary"
                size="small"
                onClick={() => setActiveView(key)}
                sx={{
                  gap: 1,
                  width: { xs: "100%", sm: "auto" },
                  minHeight: 44,
                  borderRadius: 999,
                  px: 2,
                  fontWeight: 700,
                  justifyContent: "center",
                }}
              >
                <TabIcon fontSize="small" aria-hidden="true" />
                <span>{label}</span>
                {typeof count === "number" && (
                  <Box
                    component="span"
                    sx={{
                      px: 0.9,
                      py: 0.15,
                      borderRadius: 999,
                      fontSize: "0.75rem",
                      lineHeight: 1.4,
                      bgcolor: active
                        ? "rgba(10, 10, 13, 0.18)"
                        : "color-mix(in srgb, var(--primary) 16%, transparent)",
                    }}
                  >
                    {count}
                  </Box>
                )}
              </Button>
            );
          })}
        </Stack>
      </Box>

      {showTechnology && (
        <FeedSection
          id="technology-news"
          feedKey="technology"
          title={labels.technology}
          icon={TerminalRounded}
          state={feeds.technology}
          labels={labels}
          infiniteMode={activeView === "technology"}
          onLoadMore={loadMore}
        />
      )}

      {showMorocco && (
        <FeedSection
          id="morocco-news"
          feedKey="morocco"
          title={labels.morocco}
          icon={PublicRounded}
          state={feeds.morocco}
          labels={labels}
          infiniteMode={activeView === "morocco"}
          onLoadMore={loadMore}
        />
      )}
    </Box>
  );
}
