"use client";

import { useEffect, useRef, useState } from "react";
import AddRounded from "@mui/icons-material/AddRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import SaveRounded from "@mui/icons-material/SaveRounded";
import StopRounded from "@mui/icons-material/StopRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { landingPageModels } from "@/lib/openrouter-models";

function updateParagraphs(value) {
  return value.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
}

export default function LandingPageManager() {
  const [pages, setPages] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modelsUsed, setModelsUsed] = useState([]);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [generating, setGenerating] = useState(false);
  const editorRef = useRef(null);
  const abortControllerRef = useRef(null);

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

  const updatePage = (patch) => {
    setPage((current) => ({ ...current, ...patch }));
    setNotice("");
  };

  const readSingleModelAttempt = async ({ model, index, total, signal }) => {
    const basePercent = Math.round((index / total) * 90);
    setProgressPercent(Math.max(2, basePercent));
    setProgressMessage(`Modèle ${index + 1}/${total} : ${model}…`);

    const response = await fetch("/api/admin/landing-pages/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyword, location, model }),
      signal,
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      const error = new Error(
        response.status === 504
          ? `Temps dépassé sur ${model} (504).`
          : result.error || `Erreur serveur (${response.status}) sur ${model}.`,
      );
      error.retryable = response.status >= 500 && response.status !== 503;
      error.status = response.status;
      throw error;
    }

    if (!response.headers.get("content-type")?.includes("application/x-ndjson")) {
      const error = new Error("Le serveur n’a pas démarré le flux de progression.");
      error.retryable = true;
      throw error;
    }
    const reader = response.body?.getReader();
    if (!reader) {
      const error = new Error("Le navigateur ne peut pas lire la progression de la génération.");
      error.retryable = false;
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
        const pct = Math.min(98, Math.round(basePercent + (event.percent / 100) * stepSpan));
        setProgressPercent(Math.max(2, pct));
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
              <Typography variant="h6" fontWeight={800} sx={{ mb: 1 }}>
                Générer une page
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Les modèles OpenRouter gratuits actifs puis de secours sont testés un par un jusqu’à obtenir un brouillon valide, sans blocage de durée sur Vercel.
              </Typography>
              <Box component="form" onSubmit={generatePage}>
                <Stack spacing={2}>
                  <TextField
                    fullWidth
                    label="Mot-clé ou service"
                    value={keyword}
                    onChange={(event) => setKeyword(event.target.value)}
                    required
                    inputProps={{ maxLength: 120 }}
                  />
                  <TextField
                    fullWidth
                    label="Localité"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    required
                    inputProps={{ maxLength: 100 }}
                  />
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

          <Card variant="outlined">
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                LP enregistrées ({pages.length})
              </Typography>
              {pages.length === 0 && (
                <Typography variant="body2" color="text.secondary">Aucune LP enregistrée.</Typography>
              )}
              <Stack
                spacing={1}
                sx={{
                  maxHeight: { xs: 280, lg: "none" },
                  overflowY: { xs: "auto", lg: "visible" },
                  pr: { xs: 0.5, lg: 0 },
                }}
              >
                {pages.map((item) => {
                  const selected = page?._id === item._id;
                  return (
                    <Stack key={item._id} direction="row" alignItems="center" spacing={0.75} sx={{ minWidth: 0 }}>
                      <Button
                        variant={selected ? "contained" : "outlined"}
                        onClick={() => {
                          setPage(item);
                          setError("");
                          setNotice("");
                          setModelsUsed([]);
                          scrollToEditorOnMobile();
                        }}
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 1,
                          py: 1,
                          px: 1.5,
                          textAlign: "left",
                          textTransform: "none",
                        }}
                      >
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography noWrap variant="body2" fontWeight={600}>{item.title}</Typography>
                          <Typography
                            noWrap
                            variant="caption"
                            sx={{
                              display: "block",
                              color: selected ? "inherit" : "text.secondary",
                              opacity: selected ? 0.85 : 1,
                            }}
                          >
                            {item.location} · {item.status === "published" ? "Publiée" : "Brouillon"}
                          </Typography>
                        </Box>
                        <Chip
                          size="small"
                          label={item.status === "published" ? "En ligne" : "Brouillon"}
                          color={item.status === "published" ? "success" : "default"}
                          variant={selected ? "filled" : "outlined"}
                          sx={{ flexShrink: 0 }}
                        />
                      </Button>
                      <IconButton
                        aria-label={`Supprimer ${item.title}`}
                        title="Supprimer la LP"
                        color="error"
                        disabled={busy}
                        onClick={() => deletePage(item)}
                        sx={{ flexShrink: 0 }}
                      >
                        <DeleteOutlineRounded />
                      </IconButton>
                    </Stack>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Box ref={editorRef} sx={{ minWidth: 0, scrollMarginTop: 16 }}>
        {!page ? (
          <Card variant="outlined">
            <CardContent sx={{ p: { xs: 2.5, md: 5 } }}>
              <Typography color="text.secondary">
                Renseignez un mot-clé et une localité pour générer une LP, ou sélectionnez une page enregistrée.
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
                        URL : /fr/lp/{page.slug}
                      </Typography>
                    </Box>
                    <Chip
                      label={pageStatus === "published" ? "Publiée" : "Brouillon"}
                      color={pageStatus === "published" ? "success" : "default"}
                      sx={{ flexShrink: 0 }}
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
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>Photos du portfolio</Typography>
                <Stack spacing={2}>
                  {page.photos.map((photo, index) => (
                    <Stack key={photo.src} direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}>
                      <Box
                        component="img"
                        src={photo.src}
                        alt={photo.alt}
                        sx={{
                          width: { xs: "100%", sm: 160 },
                          height: { xs: 180, sm: 100 },
                          flexShrink: 0,
                          objectFit: "cover",
                          borderRadius: 1,
                        }}
                      />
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
                        InputProps={{ startAdornment: <ImageOutlined sx={{ mr: 1, color: "text.secondary" }} /> }}
                      />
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
                  href={`/fr/lp/${page.slug}`}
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
    </Container>
  );
}
