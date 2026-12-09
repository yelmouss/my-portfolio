"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AddRounded from "@mui/icons-material/AddRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import CollectionsOutlined from "@mui/icons-material/CollectionsOutlined";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import SaveRounded from "@mui/icons-material/SaveRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import ShuffleRounded from "@mui/icons-material/ShuffleRounded";
import StopRounded from "@mui/icons-material/StopRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import InputLabel from "@mui/material/InputLabel";
import LinearProgress from "@mui/material/LinearProgress";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";

import { landingPageModels } from "@/lib/openrouter-models";

function updateParagraphs(value) {
  return value.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
}

function formatPhotoSourceLabel(src) {
  if (typeof src !== "string") return "";
  try {
    const clean = decodeURIComponent(src).replace(/^\/+/, "");
    return clean.replace("/", " · ");
  } catch {
    return src;
  }
}

const lpLocales = [
  { id: "fr", label: "Français", shortLabel: "FR" },
  { id: "en", label: "English", shortLabel: "EN" },
  { id: "it", label: "Italiano", shortLabel: "IT" },
];

const lpLocaleLabelMap = Object.fromEntries(lpLocales.map((item) => [item.id, item.label]));

const lpPageTypes = [
  {
    id: "service",
    label: "Service",
    editorLabel: "Service proposé",
    helper: "Présente un service ou une prestation que vous proposez.",
    keywordLabel: "Mot-clé ou service",
    locationLabel: "Localité",
    locationRequired: true,
    promptPlaceholder: "Ex. : insister sur Next.js et le e-commerce, ton plus direct, éviter les tarifs.",
    hints: {
      fr: { keyword: "Ex. : Développeur Next.js", location: "Ex. : Casablanca" },
      en: { keyword: "e.g. Custom Software Developer", location: "e.g. Casablanca / Remote" },
      it: { keyword: "Es. : Sviluppatore Next.js", location: "Es. : Milano / Remoto" },
    },
  },
  {
    id: "role",
    label: "Métier",
    editorLabel: "Métier / Fonction",
    helper: "Présente une fonction ou un poste que vous pouvez exercer.",
    keywordLabel: "Métier ou fonction",
    locationLabel: "Localité ou marché",
    locationRequired: true,
    promptPlaceholder: "Ex. : mettre en avant la planification WFM, l'analyse intraday et le pilotage.",
    hints: {
      fr: { keyword: "Ex. : Workforce Planner", location: "Ex. : Maroc / À distance" },
      en: { keyword: "e.g. Workforce Planner", location: "e.g. Remote / EMEA" },
      it: { keyword: "Es. : Workforce Planner", location: "Es. : Milano / Da remoto" },
    },
  },
  {
    id: "article",
    label: "Article",
    editorLabel: "Article éditorial",
    helper: "Rédige un article informatif ou un guide pratique.",
    keywordLabel: "Sujet ou mot-clé de l’article",
    locationLabel: "Contexte ou localité (facultatif)",
    locationRequired: false,
    promptPlaceholder: "Ex. : expliquer les méthodes de prévision et les erreurs fréquentes à éviter.",
    hints: {
      fr: { keyword: "Ex. : Optimiser la planification WFM", location: "Ex. : Maroc (facultatif)" },
      en: { keyword: "e.g. WFM capacity planning guide", location: "e.g. Remote teams (optional)" },
      it: { keyword: "Es. : Guida alla pianificazione WFM", location: "Es. : Italia (facoltativo)" },
    },
  },
];

const lpPageTypeLabelMap = Object.fromEntries(lpPageTypes.map((item) => [item.id, item.label]));

const pageSortColumns = [
  { id: "title", label: "Titre" },
  { id: "pageType", label: "Type" },
  { id: "locale", label: "Langue" },
  { id: "keyword", label: "Mot-clé" },
  { id: "location", label: "Localité" },
  { id: "status", label: "Statut" },
  { id: "updatedAt", label: "Mise à jour" },
];

function formatUpdatedAt(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function formatSuggestedAlt(photoItem, location) {
  if (!photoItem) return "";
  const base = (photoItem.defaultAlt || photoItem.filename || "Photo portfolio").trim();
  const loc = typeof location === "string" ? location.trim() : "";
  const combined = loc && !base.toLowerCase().includes(loc.toLowerCase()) ? `${base} — ${loc}` : base;
  return combined.slice(0, 180).trim();
}

export default function LandingPageManager() {
  const [pages, setPages] = useState([]);
  const [locale, setLocale] = useState("fr");
  const [pageType, setPageType] = useState("service");
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [listQuery, setListQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [localeFilter, setLocaleFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("updatedAt");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modelsUsed, setModelsUsed] = useState([]);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [availablePhotos, setAvailablePhotos] = useState([]);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photosError, setPhotosError] = useState("");
  const [preferredPhotos, setPreferredPhotos] = useState([null, null, null]);
  const [pickerTarget, setPickerTarget] = useState(null);
  const [pickerFolder, setPickerFolder] = useState("all");
  const [pickerSearch, setPickerSearch] = useState("");
  const editorRef = useRef(null);
  const abortControllerRef = useRef(null);

  const loadAvailablePhotos = async (targetLocale = locale) => {
    setPhotosLoading(true);
    setPhotosError("");
    try {
      const response = await fetch(
        `/api/admin/landing-pages/photos?locale=${encodeURIComponent(targetLocale || "fr")}`,
        { cache: "no-store" },
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Impossible de charger la liste des photos.");
      }
      const nextPhotos = Array.isArray(result.photos) ? result.photos : [];
      setAvailablePhotos(nextPhotos);
      return nextPhotos;
    } catch (loadError) {
      setPhotosError(loadError.message);
      return [];
    } finally {
      setPhotosLoading(false);
    }
  };

  const scrollToEditorOnMobile = () => {
    if (typeof window === "undefined" || window.innerWidth >= 1200) return;
    window.requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  async function loadPages() {
    const response = await fetch("/api/admin/landing-pages", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Impossible de charger les LP.");
    setPages(result.pages);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/admin/landing-pages", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Impossible de charger les LP.");
        if (active) setPages(result.pages);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message);
      });
    return () => {
      active = false;
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/landing-pages/photos?locale=${encodeURIComponent(locale)}`, { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Impossible de charger la liste des photos.");
        if (active) setAvailablePhotos(Array.isArray(result.photos) ? result.photos : []);
      })
      .catch((loadError) => {
        if (active) setPhotosError(loadError.message);
      });
    return () => {
      active = false;
    };
  }, [locale]);

  const openPhotoPicker = (target) => {
    setPickerTarget(target);
    setPickerFolder("all");
    setPickerSearch("");
    loadAvailablePhotos(target.mode === "editor" ? page?.locale || "fr" : locale);
  };

  const closePhotoPicker = () => {
    setPickerTarget(null);
  };

  const handleSelectPhoto = (chosen) => {
    if (!pickerTarget) return;
    if (pickerTarget.mode === "editor") {
      setPage((current) => {
        if (!current) return current;
        const photos = [...current.photos];
        photos[pickerTarget.slotIndex] = {
          src: chosen.src,
          alt: formatSuggestedAlt(chosen, current.location),
        };
        return { ...current, photos };
      });
      setNotice("");
    } else if (pickerTarget.mode === "generate") {
      setPreferredPhotos((current) => {
        const next = [...current];
        next[pickerTarget.slotIndex] = chosen;
        return next;
      });
    }
    closePhotoPicker();
  };

  const shuffleEditorPhotos = async () => {
    if (!page) return;
    const editorLocale = page.locale || "fr";
    const poolSource = editorLocale === locale && availablePhotos.length > 0
      ? availablePhotos
      : await loadAvailablePhotos(editorLocale);
    if (poolSource.length === 0) return;
    const seoPool = [...poolSource.filter((item) => item.folder === "seo Photos")].sort(() => Math.random() - 0.5);
    const stackPool = [...poolSource.filter((item) => item.folder === "stack")].sort(() => Math.random() - 0.5);
    const combined = [];
    if (seoPool.length > 0) combined.push(seoPool.shift());
    for (const item of [...stackPool, ...seoPool].sort(() => Math.random() - 0.5)) {
      if (!combined.some((existing) => existing.src === item.src)) combined.push(item);
    }
    const picked = [];
    for (let index = 0; index < 3; index += 1) {
      const candidate = combined[index] || poolSource[index % poolSource.length];
      picked.push({
        src: candidate.src,
        alt: formatSuggestedAlt(candidate, page.location),
      });
    }
    updatePage({ photos: picked });
  };

  const filteredPickerPhotos = useMemo(() => {
    const query = pickerSearch.trim().toLowerCase();
    return availablePhotos.filter((item) => {
      if (pickerFolder !== "all" && item.folder !== pickerFolder) return false;
      if (!query) return true;
      return (
        item.filename.toLowerCase().includes(query) ||
        item.folder.toLowerCase().includes(query) ||
        item.defaultAlt.toLowerCase().includes(query)
      );
    });
  }, [availablePhotos, pickerFolder, pickerSearch]);

  const visiblePages = useMemo(() => {
    const query = listQuery.trim().toLowerCase();
    const filtered = pages.filter((item) => {
      const itemLocale = item.locale || "fr";
      const itemType = item.pageType || "service";
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (localeFilter !== "all" && itemLocale !== localeFilter) return false;
      if (typeFilter !== "all" && itemType !== typeFilter) return false;
      if (!query) return true;
      return [
        item.title,
        itemLocale,
        itemType,
        lpPageTypeLabelMap[itemType],
        item.keyword,
        item.location,
        item.slug,
        item.heading,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
    const direction = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((left, right) => {
      if (sortBy === "updatedAt") {
        const leftTime = new Date(left.updatedAt || 0).getTime();
        const rightTime = new Date(right.updatedAt || 0).getTime();
        return (leftTime - rightTime) * direction;
      }
      if (sortBy === "pageType") {
        return String(left.pageType || "service").localeCompare(
          String(right.pageType || "service"),
          "fr",
          { sensitivity: "base" },
        ) * direction;
      }
      return String(left[sortBy] || "").localeCompare(String(right[sortBy] || ""), "fr", {
        sensitivity: "base",
      }) * direction;
    });
  }, [listQuery, localeFilter, pages, sortBy, sortDir, statusFilter, typeFilter]);

  const handleSort = (columnId) => {
    if (sortBy === columnId) {
      setSortDir((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortBy(columnId);
    setSortDir(columnId === "updatedAt" ? "desc" : "asc");
  };

  const photoCounts = useMemo(() => {
    let seo = 0;
    let stack = 0;
    for (const item of availablePhotos) {
      if (item.folder === "seo Photos") seo += 1;
      else if (item.folder === "stack") stack += 1;
    }
    return { all: availablePhotos.length, seo, stack };
  }, [availablePhotos]);

  const activeSlotSrcs = useMemo(() => {
    if (!pickerTarget) return [];
    if (pickerTarget.mode === "editor") {
      return (page?.photos || []).map((item) => item?.src || null);
    }
    return preferredPhotos.map((item) => item?.src || null);
  }, [page, pickerTarget, preferredPhotos]);

  const updatePage = (patch) => {
    setPage((current) => ({ ...current, ...patch }));
    setNotice("");
  };

  const readSingleModelAttempt = async ({ model, index, total, signal }) => {
    const basePercent = Math.round(((index + 0.3) / total) * 90);
    setProgressPercent(Math.max(3, basePercent));
    setProgressMessage(`Modèle ${index + 1}/${total} : ${model}…`);

    const hasPreferredPhotos = preferredPhotos.some(Boolean);
    const trimmedPrompt = customPrompt.trim();
    const response = await fetch("/api/admin/landing-pages/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale,
        pageType,
        keyword,
        location,
        model,
        ...(trimmedPrompt ? { customPrompt: trimmedPrompt } : {}),
        ...(hasPreferredPhotos
          ? { photos: preferredPhotos.map((item) => (item ? { src: item.src } : null)) }
          : {}),
      }),
      signal,
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/x-ndjson")) {
      const payload = await response.json().catch(() => ({}));
      if (response.ok && payload?.page) {
        setProgressPercent(100);
        setProgressMessage("Brouillon généré.");
        return payload;
      }
      const message =
        response.status === 504
          ? `Temps dépassé sur ${model} (504).`
          : payload?.error || `Erreur serveur (${response.status}) sur ${model}.`;
      const error = new Error(message);
      error.retryable =
        payload?.retryable !== undefined
          ? Boolean(payload.retryable)
          : response.status >= 422 && response.status !== 503;
      error.status = payload?.errorStatus || response.status;
      throw error;
    }

    const reader = response.body?.getReader();
    if (!reader) {
      const error = new Error("Le navigateur ne peut pas lire la progression de la génération.");
      error.retryable = true;
      throw error;
    }

    const decoder = new TextDecoder();
    let buffer = "";
    let result = null;
    let streamError = null;
    const handleLine = (line) => {
      if (!line.trim()) return;
      let event;
      try {
        event = JSON.parse(line);
      } catch {
        streamError = new Error("Le serveur a envoyé une progression invalide.");
        streamError.retryable = true;
        return;
      }
      if (event.type === "progress") {
        const stepSpan = 90 / total;
        const pct = Math.min(98, Math.round((index / total) * 90 + (event.percent / 100) * stepSpan));
        setProgressPercent(Math.max(3, pct));
        setProgressMessage(`Modèle ${index + 1}/${total} (${model}) · ${event.message}`);
      } else if (event.type === "error") {
        streamError = new Error(event.error || `Échec sur ${model}.`);
        streamError.retryable = event.retryable !== false;
        streamError.status = event.errorStatus;
      } else if (event.type === "result") {
        result = event;
        setProgressPercent(100);
        setProgressMessage(event.message);
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      lines.forEach(handleLine);
      if (done) break;
    }
    handleLine(buffer);
    if (streamError) throw streamError;
    if (!result) {
      const error = new Error(`Flux terminé sans brouillon sur ${model}.`);
      error.retryable = true;
      throw error;
    }
    return result;
  };

  const generatePage = async (event) => {
    event.preventDefault();
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setBusy(true);
    setGenerating(true);
    setError("");
    setNotice("");
    setModelsUsed([]);
    setProgressPercent(1);
    setProgressMessage("Récupération des modèles OpenRouter disponibles…");
    try {
      let candidateModels = landingPageModels;
      const modelsResponse = await fetch("/api/admin/landing-pages/models", {
        cache: "no-store",
        signal: controller.signal,
      });
      if (modelsResponse.ok) {
        const modelsData = await modelsResponse.json().catch(() => null);
        if (Array.isArray(modelsData?.models) && modelsData.models.length > 0) {
          candidateModels = modelsData.models;
        }
      } else if (modelsResponse.status === 401 || modelsResponse.status === 503) {
        const result = await modelsResponse.json().catch(() => ({}));
        throw new Error(result.error || "Impossible de lister les modèles OpenRouter.");
      }

      let lastError = null;
      let skipPaid = false;
      let attempts = 0;

      for (let index = 0; index < candidateModels.length; index += 1) {
        if (controller.signal.aborted) break;
        const model = candidateModels[index];
        const isFree = model === "openrouter/free" || model.endsWith(":free");
        if (skipPaid && !isFree) continue;

        attempts += 1;
        try {
          const result = await readSingleModelAttempt({
            model,
            index,
            total: candidateModels.length,
            signal: controller.signal,
          });
          setPage(result.page);
          setModelsUsed(result.usedModels || [model]);
          setNotice(
            `Brouillon généré (${attempts} modèle${attempts > 1 ? "s" : ""} testé${attempts > 1 ? "s" : ""}) : relisez et modifiez le contenu avant publication.`,
          );
          scrollToEditorOnMobile();
          return;
        } catch (attemptError) {
          if (controller.signal.aborted || attemptError.name === "AbortError") break;
          lastError = attemptError;
          if (attemptError.retryable === false) {
            throw attemptError;
          }
          if (attemptError.status === 402 && !isFree) {
            skipPaid = true;
          }
        }
      }

      if (controller.signal.aborted) {
        setProgressMessage("Génération arrêtée.");
        return;
      }

      throw new Error(
        `Aucun modèle OpenRouter n’a pu générer un brouillon valide (${attempts} modèle${attempts > 1 ? "s" : ""} testé${attempts > 1 ? "s" : ""}).${lastError?.message ? ` Dernière erreur : ${lastError.message}` : ""}`,
      );
    } catch (generateError) {
      if (generateError.name === "AbortError" || controller.signal.aborted) {
        setProgressMessage("Génération arrêtée.");
      } else {
        setError(generateError.message);
        setProgressMessage("Génération interrompue.");
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setGenerating(false);
      setBusy(false);
    }
  };

  const savePage = async (status) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        page._id ? `/api/admin/landing-pages/${page._id}` : "/api/admin/landing-pages",
        {
          method: page._id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...page, status }),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Impossible d’enregistrer la LP.");
      setPage(result.page);
      setNotice(status === "published" ? "LP publiée et ajoutée aux plans du site." : "Brouillon enregistré.");
      await loadPages();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  };

  const deletePage = async (item) => {
    if (!window.confirm(`Supprimer « ${item.title} » ? Cette action est définitive.`)) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/landing-pages/${item._id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Impossible de supprimer la LP.");
      if (page?._id === item._id) setPage(null);
      setNotice("LP supprimée.");
      await loadPages();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setBusy(false);
    }
  };

  const pageStatus = page?._id ? page.status : "draft";

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2.5, md: 6 }, px: { xs: 1.5, sm: 3 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "flex-start" }}
        gap={2}
        sx={{ mb: { xs: 3, md: 4 } }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="h1"
            variant="h3"
            fontWeight={800}
            sx={{ fontSize: { xs: "1.75rem", sm: "2.25rem", md: "3rem" }, lineHeight: 1.15 }}
          >
            Pages locales (LP)
          </Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5, fontSize: { sm: "1rem" } }}>
            Générez un brouillon avec les modèles configurés OpenRouter, relisez-le, puis publiez-le quand il est prêt.
          </Typography>
        </Box>
        <Button
          startIcon={<AddRounded />}
          variant="outlined"
          sx={{ alignSelf: { xs: "stretch", sm: "flex-start" }, flexShrink: 0, whiteSpace: "nowrap" }}
          onClick={() => {
            setPage(null);
            setError("");
            setNotice("");
            setModelsUsed([]);
            setProgressPercent(0);
            setProgressMessage("");
          }}
        >
          Nouvelle LP
        </Button>
      </Stack>

      {error && <Typography role="alert" color="error" sx={{ mb: 2, overflowWrap: "anywhere" }}>{error}</Typography>}
      {notice && <Typography role="status" color="success.main" sx={{ mb: 2, overflowWrap: "anywhere" }}>{notice}</Typography>}

      <Card variant="outlined" sx={{ mb: { xs: 2.5, md: 3 } }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h6" fontWeight={800}>
                LP enregistrées ({visiblePages.length}{visiblePages.length === pages.length ? "" : ` / ${pages.length}`})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Filtrez et triez les pages, puis ouvrez-en une pour la relire.
              </Typography>
            </Box>
            <TextField
              size="small"
              placeholder="Filtrer par titre, mot-clé, localité ou slug…"
              value={listQuery}
              onChange={(event) => setListQuery(event.target.value)}
              sx={{ minWidth: { md: 320 }, width: { xs: "100%", md: 360 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
          <Stack spacing={1.25} sx={{ mb: 2 }}>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1.5}>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {[
                  { id: "all", label: `Toutes (${pages.length})` },
                  { id: "published", label: `Publiées (${pages.filter((item) => item.status === "published").length})` },
                  { id: "draft", label: `Brouillons (${pages.filter((item) => item.status !== "published").length})` },
                ].map((option) => (
                  <Chip
                    key={option.id}
                    label={option.label}
                    color={statusFilter === option.id ? "primary" : "default"}
                    variant={statusFilter === option.id ? "filled" : "outlined"}
                    onClick={() => setStatusFilter(option.id)}
                  />
                ))}
              </Stack>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip
                  label="Toutes langues"
                  color={localeFilter === "all" ? "primary" : "default"}
                  variant={localeFilter === "all" ? "filled" : "outlined"}
                  onClick={() => setLocaleFilter("all")}
                />
                {lpLocales.map((option) => {
                  const count = pages.filter((item) => (item.locale || "fr") === option.id).length;
                  return (
                    <Chip
                      key={option.id}
                      label={`${option.shortLabel} (${count})`}
                      color={localeFilter === option.id ? "primary" : "default"}
                      variant={localeFilter === option.id ? "filled" : "outlined"}
                      onClick={() => setLocaleFilter(option.id)}
                    />
                  );
                })}
              </Stack>
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip
                label="Tous types"
                color={typeFilter === "all" ? "primary" : "default"}
                variant={typeFilter === "all" ? "filled" : "outlined"}
                onClick={() => setTypeFilter("all")}
              />
              {lpPageTypes.map((option) => {
                const count = pages.filter((item) => (item.pageType || "service") === option.id).length;
                return (
                  <Chip
                    key={option.id}
                    label={`${option.label} (${count})`}
                    color={typeFilter === option.id ? "primary" : "default"}
                    variant={typeFilter === option.id ? "filled" : "outlined"}
                    onClick={() => setTypeFilter(option.id)}
                  />
                );
              })}
            </Stack>
          </Stack>
          {pages.length === 0 ? (
            <Typography variant="body2" color="text.secondary">Aucune LP enregistrée.</Typography>
          ) : visiblePages.length === 0 ? (
            <Typography variant="body2" color="text.secondary">Aucune LP ne correspond à ce filtre.</Typography>
          ) : (
            <TableContainer sx={{ maxHeight: 420 }}>
              <Table size="small" stickyHeader aria-label="Pages locales enregistrées">
                <TableHead>
                  <TableRow>
                    {pageSortColumns.map((column) => (
                      <TableCell key={column.id} sortDirection={sortBy === column.id ? sortDir : false}>
                        <TableSortLabel
                          active={sortBy === column.id}
                          direction={sortBy === column.id ? sortDir : "asc"}
                          onClick={() => handleSort(column.id)}
                        >
                          {column.label}
                        </TableSortLabel>
                      </TableCell>
                    ))}
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visiblePages.map((item) => {
                    const selected = page?._id === item._id;
                    const published = item.status === "published";
                    const itemLocale = item.locale || "fr";
                    const itemType = item.pageType || "service";
                    return (
                      <TableRow
                        key={item._id}
                        hover
                        selected={selected}
                        tabIndex={0}
                        onClick={() => {
                          setPage({ ...item, locale: itemLocale, pageType: itemType, location: item.location || "" });
                          setError("");
                          setNotice("");
                          setModelsUsed([]);
                          window.requestAnimationFrame(() => {
                            editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                          });
                        }}
                        onKeyDown={(event) => {
                          if (event.key !== "Enter" && event.key !== " ") return;
                          event.preventDefault();
                          setPage({ ...item, locale: itemLocale, pageType: itemType, location: item.location || "" });
                          setError("");
                          setNotice("");
                          setModelsUsed([]);
                          window.requestAnimationFrame(() => {
                            editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                          });
                        }}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell sx={{ maxWidth: 280 }}>
                          <Typography variant="body2" fontWeight={700} noWrap title={item.title}>
                            {item.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: "block" }}>
                            /{itemLocale}/article/{item.slug}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={lpPageTypeLabelMap[itemType] || "Service"}
                            color={itemType === "role" ? "secondary" : itemType === "article" ? "info" : "default"}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={itemLocale.toUpperCase()}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell sx={{ maxWidth: 180 }}>
                          <Typography variant="body2" noWrap title={item.keyword}>{item.keyword}</Typography>
                        </TableCell>
                        <TableCell>{item.location || "—"}</TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={published ? "Publiée" : "Brouillon"}
                            color={published ? "success" : "default"}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell sx={{ whiteSpace: "nowrap" }}>{formatUpdatedAt(item.updatedAt)}</TableCell>
                        <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                          {published && (
                            <IconButton
                              component="a"
                              href={`/${itemLocale}/article/${item.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Voir ${item.title}`}
                              title="Voir la page publiée"
                              onClick={(event) => event.stopPropagation()}
                            >
                              <OpenInNewRounded fontSize="small" />
                            </IconButton>
                          )}
                          <IconButton
                            aria-label={`Supprimer ${item.title}`}
                            title="Supprimer la LP"
                            color="error"
                            disabled={busy}
                            onClick={(event) => {
                              event.stopPropagation();
                              deletePage(item);
                            }}
                          >
                            <DeleteOutlineRounded fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
      {modelsUsed.length > 0 && (
        <Typography color="text.secondary" variant="body2" sx={{ mb: 2, overflowWrap: "anywhere" }}>
          Modèle utilisé : {modelsUsed.join(", ")}
        </Typography>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "340px minmax(0, 1fr)" },
          gap: { xs: 2.5, md: 3 },
          alignItems: "start",
        }}
      >
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ alignSelf: "start", minWidth: 0 }}>
          <Card variant="outlined">
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                Générer une page
              </Typography>
              <Box component="form" onSubmit={generatePage}>
                <Stack spacing={2}>
                  {(() => {
                    const activeType = lpPageTypes.find((item) => item.id === pageType) || lpPageTypes[0];
                    const hints = activeType.hints[locale] || activeType.hints.fr;
                    return (
                      <>
                        <Box>
                          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ display: "block", mb: 0.75 }}>
                            Type de page
                          </Typography>
                          <ToggleButtonGroup
                            exclusive
                            fullWidth
                            size="small"
                            color="primary"
                            value={pageType}
                            onChange={(_event, nextType) => {
                              if (nextType) setPageType(nextType);
                            }}
                            aria-label="Type de page à générer"
                          >
                            {lpPageTypes.map((option) => (
                              <ToggleButton key={option.id} value={option.id}>
                                {option.label}
                              </ToggleButton>
                            ))}
                          </ToggleButtonGroup>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.75 }}>
                            {activeType.helper}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ display: "block", mb: 0.75 }}>
                            Langue de la page
                          </Typography>
                          <ToggleButtonGroup
                            exclusive
                            fullWidth
                            size="small"
                            color="primary"
                            value={locale}
                            onChange={(_event, nextLocale) => {
                              if (nextLocale) setLocale(nextLocale);
                            }}
                            aria-label="Langue de génération de la LP"
                          >
                            {lpLocales.map((option) => (
                              <ToggleButton key={option.id} value={option.id}>
                                {option.label} ({option.shortLabel})
                              </ToggleButton>
                            ))}
                          </ToggleButtonGroup>
                        </Box>
                        <TextField
                          fullWidth
                          label={activeType.keywordLabel}
                          placeholder={hints.keyword}
                          value={keyword}
                          onChange={(event) => setKeyword(event.target.value)}
                          required
                          inputProps={{ maxLength: 120 }}
                        />
                        <TextField
                          fullWidth
                          label={activeType.locationLabel}
                          placeholder={hints.location}
                          value={location}
                          onChange={(event) => setLocation(event.target.value)}
                          required={activeType.locationRequired}
                          inputProps={{ maxLength: 100 }}
                        />
                        <TextField
                          fullWidth
                          label="Instructions pour l’IA (facultatif)"
                          placeholder={activeType.promptPlaceholder}
                          value={customPrompt}
                          onChange={(event) => setCustomPrompt(event.target.value)}
                          multiline
                          minRows={3}
                          inputProps={{ maxLength: 1000 }}
                          helperText={`${customPrompt.trim().length}/1000 · envoyées avec la demande de génération si vous les renseignez`}
                        />
                      </>
                    );
                  })()}
                  <Box>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Photos (optionnel · seo Photos & stack)
                      </Typography>
                      {preferredPhotos.some(Boolean) && (
                        <Button
                          size="small"
                          type="button"
                          onClick={() => setPreferredPhotos([null, null, null])}
                          sx={{ minWidth: 0, py: 0, px: 0.75, fontSize: "0.75rem" }}
                        >
                          Auto
                        </Button>
                      )}
                    </Stack>
                    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 1 }}>
                      {preferredPhotos.map((item, index) => (
                        <ButtonBase
                          key={`gen-photo-${index}`}
                          type="button"
                          onClick={() => openPhotoPicker({ mode: "generate", slotIndex: index })}
                          sx={{
                            position: "relative",
                            aspectRatio: "16 / 10",
                            borderRadius: 1,
                            border: 1,
                            borderColor: item ? "primary.main" : "divider",
                            overflow: "hidden",
                            bgcolor: "action.hover",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 0.25,
                            "&:hover": { borderColor: "primary.main" },
                          }}
                        >
                          {item ? (
                            <Box
                              component="img"
                              src={item.src}
                              alt={item.filename}
                              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                          ) : (
                            <>
                              <CollectionsOutlined sx={{ fontSize: 18, color: "text.secondary" }} />
                              <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.68rem" }}>
                                Auto #{index + 1}
                              </Typography>
                            </>
                          )}
                        </ButtonBase>
                      ))}
                    </Box>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Button
                      type="submit"
                      fullWidth
                      disabled={busy}
                      variant="contained"
                      startIcon={<AutoAwesomeRounded />}
                    >
                      {busy ? "Génération en cours…" : "Générer le brouillon"}
                    </Button>
                    {generating && (
                      <Button
                        type="button"
                        color="error"
                        variant="outlined"
                        startIcon={<StopRounded />}
                        onClick={() => abortControllerRef.current?.abort()}
                        sx={{ flexShrink: 0 }}
                      >
                        Arrêter
                      </Button>
                    )}
                  </Stack>
                  {(busy || progressPercent > 0) && (
                    <Stack spacing={0.75} role="status" aria-live="polite">
                      <Typography variant="caption" color="text.secondary" sx={{ overflowWrap: "anywhere" }}>
                        {progressPercent}% · {progressMessage}
                      </Typography>
                      <LinearProgress variant="determinate" value={progressPercent} />
                    </Stack>
                  )}
                </Stack>
              </Box>
            </CardContent>
          </Card>

        </Stack>

        <Box ref={editorRef} sx={{ minWidth: 0, scrollMarginTop: 16 }}>
        {!page ? (
          <Card variant="outlined">
            <CardContent sx={{ p: { xs: 2.5, md: 5 } }}>
              <Typography color="text.secondary">
                Choisissez le type (Service, Métier ou Article) et la langue pour générer une page, ou sélectionnez une page enregistrée.
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Box component="form" onSubmit={(event) => event.preventDefault()} sx={{ minWidth: 0 }}>
            <Card variant="outlined" sx={{ mb: { xs: 2.5, md: 3 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack spacing={2}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    gap={1.5}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h6" fontWeight={800}>Contenu et référencement</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: "anywhere", wordBreak: "break-word" }}>
                        URL : /{page.locale || "fr"}/article/{page.slug}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ flexShrink: 0 }}>
                      <Chip
                        size="small"
                        label={lpPageTypeLabelMap[page.pageType || "service"] || "Service"}
                        color={(page.pageType || "service") === "role" ? "secondary" : (page.pageType || "service") === "article" ? "info" : "default"}
                        variant="outlined"
                      />
                      <Chip
                        size="small"
                        label={lpLocaleLabelMap[page.locale || "fr"] || "Français"}
                        variant="outlined"
                      />
                      <Chip
                        label={pageStatus === "published" ? "Publiée" : "Brouillon"}
                        color={pageStatus === "published" ? "success" : "default"}
                      />
                    </Stack>
                  </Stack>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <FormControl fullWidth size="small">
                      <InputLabel id="lp-editor-type-label">Type de page</InputLabel>
                      <Select
                        labelId="lp-editor-type-label"
                        label="Type de page"
                        value={page.pageType || "service"}
                        onChange={(event) => updatePage({ pageType: event.target.value })}
                      >
                        {lpPageTypes.map((option) => (
                          <MenuItem key={option.id} value={option.id}>
                            {option.editorLabel}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <FormControl fullWidth size="small">
                      <InputLabel id="lp-editor-locale-label">Langue de la page</InputLabel>
                      <Select
                        labelId="lp-editor-locale-label"
                        label="Langue de la page"
                        value={page.locale || "fr"}
                        onChange={(event) => updatePage({ locale: event.target.value })}
                      >
                        {lpLocales.map((option) => (
                          <MenuItem key={option.id} value={option.id}>
                            {option.label} ({option.shortLabel})
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Mot-clé / sujet"
                      value={page.keyword || ""}
                      onChange={(event) => updatePage({ keyword: event.target.value })}
                      required
                      inputProps={{ maxLength: 120 }}
                    />
                    <TextField
                      fullWidth
                      size="small"
                      label={(page.pageType || "service") === "article" ? "Localité / contexte (facultatif)" : "Localité"}
                      value={page.location || ""}
                      onChange={(event) => updatePage({ location: event.target.value })}
                      required={(page.pageType || "service") !== "article"}
                      inputProps={{ maxLength: 100 }}
                    />
                  </Stack>
                  <TextField fullWidth label="Titre SEO" value={page.title} onChange={(event) => updatePage({ title: event.target.value })} required inputProps={{ maxLength: 180 }} />
                  <TextField fullWidth label="Description SEO" value={page.description} onChange={(event) => updatePage({ description: event.target.value })} required multiline minRows={2} inputProps={{ maxLength: 320 }} />
                  <TextField fullWidth label="Titre principal (H1)" value={page.heading} onChange={(event) => updatePage({ heading: event.target.value })} required inputProps={{ maxLength: 180 }} />
                  <TextField fullWidth label="Introduction" value={page.intro} onChange={(event) => updatePage({ intro: event.target.value })} required multiline minRows={3} inputProps={{ maxLength: 1200 }} />
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ mb: { xs: 2.5, md: 3 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 0.5 }}>
                  Points clés (GEO / Google)
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Synthèse affichée sous l’introduction pour les réponses directes Google et moteurs IA.
                </Typography>
                <Stack spacing={1.5}>
                  {(page.highlights || []).map((item, index) => (
                    <Stack key={`highlight-${index}`} direction={{ xs: "column", sm: "row" }} spacing={1} alignItems={{ sm: "center" }}>
                      <TextField
                        fullWidth
                        size="small"
                        label={`Point clé ${index + 1}`}
                        value={item}
                        onChange={(event) => {
                          const highlights = [...(page.highlights || [])];
                          highlights[index] = event.target.value;
                          updatePage({ highlights });
                        }}
                        required
                        inputProps={{ maxLength: 240 }}
                      />
                      <Button
                        size="small"
                        color="error"
                        onClick={() =>
                          updatePage({
                            highlights: (page.highlights || []).filter((_, itemIndex) => itemIndex !== index),
                          })
                        }
                        sx={{ alignSelf: { xs: "flex-start", sm: "center" }, flexShrink: 0 }}
                      >
                        Supprimer
                      </Button>
                    </Stack>
                  ))}
                </Stack>
                <Button
                  startIcon={<AddRounded />}
                  variant="outlined"
                  disabled={(page.highlights || []).length >= 6}
                  onClick={() => updatePage({ highlights: [...(page.highlights || []), ""] })}
                  sx={{ mt: 2, width: { xs: "100%", sm: "auto" } }}
                >
                  Ajouter un point clé
                </Button>
              </CardContent>
            </Card>

            <Stack spacing={2}>
              {page.sections.map((section, index) => (
                <Card key={`section-${index}`} variant="outlined">
                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Stack spacing={2}>
                      <TextField
                        fullWidth
                        label={`Titre de la section ${index + 1}`}
                        value={section.title}
                        onChange={(event) => {
                          const sections = [...page.sections];
                          sections[index] = { ...section, title: event.target.value };
                          updatePage({ sections });
                        }}
                        required
                      />
                      <TextField
                        fullWidth
                        label="Paragraphes (séparez-les par une ligne vide)"
                        value={section.paragraphs.join("\n\n")}
                        onChange={(event) => {
                          const sections = [...page.sections];
                          sections[index] = { ...section, paragraphs: updateParagraphs(event.target.value) };
                          updatePage({ sections });
                        }}
                        multiline
                        minRows={5}
                        required
                      />
                      <Button
                        size="small"
                        color="error"
                        disabled={page.sections.length <= 2}
                        onClick={() => updatePage({ sections: page.sections.filter((_, itemIndex) => itemIndex !== index) })}
                        sx={{ alignSelf: "flex-start" }}
                      >
                        Supprimer la section
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
              <Button
                startIcon={<AddRounded />}
                variant="outlined"
                disabled={page.sections.length >= 6}
                onClick={() => updatePage({ sections: [...page.sections, { title: "", paragraphs: [""] }] })}
                sx={{ width: { xs: "100%", sm: "auto" }, alignSelf: { sm: "flex-start" } }}
              >
                Ajouter une section
              </Button>
            </Stack>

            <Card variant="outlined" sx={{ mt: { xs: 2.5, md: 3 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>Questions fréquentes</Typography>
                <Stack spacing={2}>
                  {page.faqs.map((faq, index) => (
                    <Box key={`faq-${index}`}>
                      {index > 0 && <Divider sx={{ mb: 2 }} />}
                      <Stack spacing={2}>
                        <TextField
                          fullWidth
                          label={`Question ${index + 1}`}
                          value={faq.question}
                          onChange={(event) => {
                            const faqs = [...page.faqs];
                            faqs[index] = { ...faq, question: event.target.value };
                            updatePage({ faqs });
                          }}
                          required
                        />
                        <TextField
                          fullWidth
                          label="Réponse"
                          value={faq.answer}
                          onChange={(event) => {
                            const faqs = [...page.faqs];
                            faqs[index] = { ...faq, answer: event.target.value };
                            updatePage({ faqs });
                          }}
                          multiline
                          minRows={2}
                          required
                        />
                        <Button
                          size="small"
                          color="error"
                          disabled={page.faqs.length <= 3}
                          onClick={() => updatePage({ faqs: page.faqs.filter((_, itemIndex) => itemIndex !== index) })}
                          sx={{ alignSelf: "flex-start" }}
                        >
                          Supprimer la question
                        </Button>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
                <Button
                  startIcon={<AddRounded />}
                  variant="outlined"
                  disabled={page.faqs.length >= 8}
                  onClick={() => updatePage({ faqs: [...page.faqs, { question: "", answer: "" }] })}
                  sx={{ mt: 2, width: { xs: "100%", sm: "auto" } }}
                >
                  Ajouter une question
                </Button>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ mt: { xs: 2.5, md: 3 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 0.5 }}>
                  Documentation et ressources utiles
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Liens externes officiels (MDN, Next.js, web.dev, IA, Google Search Central…) affichés sur la page et dans le JSON-LD.
                </Typography>
                <Stack spacing={2}>
                  {(page.resources || []).map((resource, index) => (
                    <Box key={`resource-${index}`}>
                      {index > 0 && <Divider sx={{ mb: 2 }} />}
                      <Stack spacing={1.5}>
                        <TextField
                          fullWidth
                          size="small"
                          label={`Titre de la ressource ${index + 1}`}
                          value={resource.title}
                          onChange={(event) => {
                            const resources = [...(page.resources || [])];
                            resources[index] = { ...resource, title: event.target.value };
                            updatePage({ resources });
                          }}
                          required
                          inputProps={{ maxLength: 180 }}
                        />
                        <TextField
                          fullWidth
                          size="small"
                          type="url"
                          label="URL HTTPS"
                          value={resource.url}
                          onChange={(event) => {
                            const resources = [...(page.resources || [])];
                            resources[index] = { ...resource, url: event.target.value };
                            updatePage({ resources });
                          }}
                          required
                          inputProps={{ maxLength: 500 }}
                        />
                        <TextField
                          fullWidth
                          size="small"
                          label="Description courte"
                          value={resource.description || ""}
                          onChange={(event) => {
                            const resources = [...(page.resources || [])];
                            resources[index] = { ...resource, description: event.target.value };
                            updatePage({ resources });
                          }}
                          inputProps={{ maxLength: 320 }}
                        />
                        <Button
                          size="small"
                          color="error"
                          onClick={() =>
                            updatePage({
                              resources: (page.resources || []).filter((_, itemIndex) => itemIndex !== index),
                            })
                          }
                          sx={{ alignSelf: "flex-start" }}
                        >
                          Supprimer la ressource
                        </Button>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
                <Button
                  startIcon={<AddRounded />}
                  variant="outlined"
                  disabled={(page.resources || []).length >= 8}
                  onClick={() =>
                    updatePage({
                      resources: [...(page.resources || []), { title: "", url: "https://", description: "" }],
                    })
                  }
                  sx={{ mt: 2, width: { xs: "100%", sm: "auto" } }}
                >
                  Ajouter une ressource
                </Button>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ mt: { xs: 2.5, md: 3 } }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  gap={1.5}
                  sx={{ mb: 2 }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={800}>Photos du portfolio</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Choisissez parmi les dossiers dynamiques <code>seo Photos</code> et <code>stack</code> ({availablePhotos.length} disponibles).
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1} sx={{ flexShrink: 0, flexWrap: "wrap" }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<RefreshRounded />}
                      disabled={photosLoading}
                      onClick={() => loadAvailablePhotos(page.locale || "fr")}
                    >
                      Actualiser
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<ShuffleRounded />}
                      disabled={availablePhotos.length === 0}
                      onClick={shuffleEditorPhotos}
                    >
                      Mélanger
                    </Button>
                  </Stack>
                </Stack>
                {photosError && (
                  <Typography color="error" variant="body2" sx={{ mb: 2 }}>
                    {photosError}
                  </Typography>
                )}
                <Stack spacing={2.5}>
                  {page.photos.map((photo, index) => (
                    <Stack
                      key={`photo-slot-${index}`}
                      direction={{ xs: "column", sm: "row" }}
                      spacing={2}
                      alignItems={{ sm: "flex-start" }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: { xs: "100%", sm: 180 },
                          height: { xs: 180, sm: 112 },
                          flexShrink: 0,
                          borderRadius: 1.5,
                          overflow: "hidden",
                          border: 1,
                          borderColor: "divider",
                          bgcolor: "action.hover",
                        }}
                      >
                        <Box
                          component="img"
                          src={photo.src}
                          alt={photo.alt}
                          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      </Box>
                      <Stack spacing={1.25} sx={{ flex: 1, minWidth: 0, width: "100%" }}>
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          spacing={1}
                          alignItems={{ xs: "flex-start", sm: "center" }}
                          justifyContent="space-between"
                        >
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ overflowWrap: "anywhere" }}
                          >
                            Photo {index + 1} · {formatPhotoSourceLabel(photo.src)}
                          </Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<CollectionsOutlined />}
                            onClick={() => openPhotoPicker({ mode: "editor", slotIndex: index })}
                            sx={{ flexShrink: 0 }}
                          >
                            Changer la photo
                          </Button>
                        </Stack>
                        <TextField
                          fullWidth
                          label={`Texte alternatif de la photo ${index + 1}`}
                          value={photo.alt}
                          onChange={(event) => {
                            const photos = [...page.photos];
                            photos[index] = { ...photo, alt: event.target.value };
                            updatePage({ photos });
                          }}
                          required
                          inputProps={{ maxLength: 180 }}
                          InputProps={{ startAdornment: <ImageOutlined sx={{ mr: 1, color: "text.secondary" }} /> }}
                        />
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Divider sx={{ my: 3 }} />
            <Stack direction={{ xs: "column", sm: "row" }} flexWrap="wrap" gap={1.5}>
              <Button
                disabled={busy}
                startIcon={<SaveRounded />}
                variant="outlined"
                onClick={() => savePage("draft")}
                sx={{ order: { xs: 2, sm: 1 }, width: { xs: "100%", sm: "auto" } }}
              >
                {pageStatus === "published" ? "Dépublier et enregistrer en brouillon" : "Enregistrer le brouillon"}
              </Button>
              <Button
                disabled={busy}
                variant="contained"
                onClick={() => savePage("published")}
                sx={{ order: { xs: 1, sm: 2 }, width: { xs: "100%", sm: "auto" } }}
              >
                {pageStatus === "published" ? "Enregistrer et mettre à jour" : "Valider et publier"}
              </Button>
              {pageStatus === "published" && (
                <Button
                  component="a"
                  href={`/${page.locale || "fr"}/article/${page.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  startIcon={<OpenInNewRounded />}
                  sx={{ order: { xs: 3, sm: 3 }, width: { xs: "100%", sm: "auto" } }}
                >
                  Voir la page publiée
                </Button>
              )}
            </Stack>
          </Box>
        )}
        </Box>
      </Box>

      <Dialog
        open={Boolean(pickerTarget)}
        onClose={closePhotoPicker}
        fullWidth
        maxWidth="md"
        scroll="paper"
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
          <Typography component="span" variant="h6" fontWeight={800}>
            {pickerTarget ? `Choisir la photo ${pickerTarget.slotIndex + 1}` : "Choisir une photo"}
          </Typography>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Button
              size="small"
              startIcon={<RefreshRounded />}
              disabled={photosLoading}
              onClick={() => loadAvailablePhotos(pickerTarget?.mode === "editor" ? page?.locale || "fr" : locale)}
            >
              Actualiser
            </Button>
            <IconButton aria-label="Fermer" onClick={closePhotoPicker}>
              <CloseRounded />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
            >
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip
                  label={`Toutes (${photoCounts.all})`}
                  color={pickerFolder === "all" ? "primary" : "default"}
                  variant={pickerFolder === "all" ? "filled" : "outlined"}
                  onClick={() => setPickerFolder("all")}
                />
                <Chip
                  label={`seo Photos (${photoCounts.seo})`}
                  color={pickerFolder === "seo Photos" ? "primary" : "default"}
                  variant={pickerFolder === "seo Photos" ? "filled" : "outlined"}
                  onClick={() => setPickerFolder("seo Photos")}
                />
                <Chip
                  label={`stack (${photoCounts.stack})`}
                  color={pickerFolder === "stack" ? "primary" : "default"}
                  variant={pickerFolder === "stack" ? "filled" : "outlined"}
                  onClick={() => setPickerFolder("stack")}
                />
              </Stack>
              <TextField
                size="small"
                placeholder="Rechercher par nom…"
                value={pickerSearch}
                onChange={(event) => setPickerSearch(event.target.value)}
                sx={{ minWidth: { sm: 240 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRounded fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>

            {photosError && (
              <Typography color="error" variant="body2">
                {photosError}
              </Typography>
            )}

            {photosLoading && availablePhotos.length === 0 ? (
              <Stack alignItems="center" py={5}>
                <CircularProgress size={28} />
              </Stack>
            ) : filteredPickerPhotos.length === 0 ? (
              <Typography color="text.secondary" variant="body2" sx={{ py: 3, textAlign: "center" }}>
                Aucune photo ne correspond à ce filtre dans <code>public/seo Photos</code> ou <code>public/stack</code>.
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(3, minmax(0, 1fr))",
                    md: "repeat(4, minmax(0, 1fr))",
                  },
                  gap: 1.5,
                }}
              >
                {filteredPickerPhotos.map((item) => {
                  const currentSrc = pickerTarget ? activeSlotSrcs[pickerTarget.slotIndex] : null;
                  const isCurrentSlot = currentSrc === item.src;
                  const otherSlotIndex = activeSlotSrcs.findIndex(
                    (src, idx) => idx !== pickerTarget?.slotIndex && src === item.src,
                  );

                  return (
                    <ButtonBase
                      key={item.src}
                      type="button"
                      onClick={() => handleSelectPhoto(item)}
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        textAlign: "left",
                        borderRadius: 1.5,
                        border: isCurrentSlot ? 2 : 1,
                        borderColor: isCurrentSlot ? "primary.main" : "divider",
                        overflow: "hidden",
                        bgcolor: "background.paper",
                        transition: "border-color 0.15s ease, transform 0.15s ease",
                        "&:hover": { borderColor: "primary.main" },
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "16 / 10",
                          width: "100%",
                          bgcolor: "action.hover",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.src}
                          alt={item.defaultAlt}
                          loading="lazy"
                          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                        {isCurrentSlot && (
                          <CheckCircleRounded
                            color="primary"
                            sx={{
                              position: "absolute",
                              top: 6,
                              right: 6,
                              bgcolor: "background.paper",
                              borderRadius: "50%",
                              fontSize: 20,
                            }}
                          />
                        )}
                      </Box>
                      <Box sx={{ p: 1, minWidth: 0 }}>
                        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.5, flexWrap: "wrap" }}>
                          <Chip
                            size="small"
                            label={item.folderLabel}
                            color={item.folder === "seo Photos" ? "primary" : "default"}
                            variant="outlined"
                            sx={{ height: 20, fontSize: "0.68rem" }}
                          />
                          {otherSlotIndex >= 0 && (
                            <Chip
                              size="small"
                              label={`Photo ${otherSlotIndex + 1}`}
                              sx={{ height: 20, fontSize: "0.68rem" }}
                            />
                          )}
                        </Stack>
                        <Typography
                          variant="caption"
                          fontWeight={600}
                          title={item.filename}
                          sx={{
                            display: "block",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.filename}
                        </Typography>
                      </Box>
                    </ButtonBase>
                  );
                })}
              </Box>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          {pickerTarget?.mode === "generate" && preferredPhotos[pickerTarget.slotIndex] && (
            <Button
              color="inherit"
              onClick={() => {
                setPreferredPhotos((current) => {
                  const next = [...current];
                  next[pickerTarget.slotIndex] = null;
                  return next;
                });
                closePhotoPicker();
              }}
            >
              Remettre en automatique
            </Button>
          )}
          <Button onClick={closePhotoPicker}>Fermer</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
