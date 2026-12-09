"use client";

import { useEffect, useMemo, useState } from "react";
import AddRounded from "@mui/icons-material/AddRounded";
import ArrowDownwardRounded from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRounded from "@mui/icons-material/ArrowUpwardRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import SaveRounded from "@mui/icons-material/SaveRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { countArticleWords } from "@/lib/blog-word-count";

const localeNames = { fr: "Français", en: "English", it: "Italiano" };
const blankArticle = () => ({
  slug: "",
  locale: "fr",
  title: "",
  description: "",
  category: "",
  coverImage: "",
  status: "draft",
  blocks: [{ kind: "heading", level: 2, text: "" }, { kind: "paragraph", text: "" }],
});

export default function AdminEditor() {
  const [articles, setArticles] = useState([]);
  const [article, setArticle] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [draggedBlock, setDraggedBlock] = useState(null);

  const wordCount = useMemo(
    () => (article ? countArticleWords(article) : 0),
    [article],
  );

  async function loadArticles() {
    const response = await fetch("/api/admin/articles", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Impossible de charger les articles.");
    setArticles(result.articles);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/admin/articles", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Impossible de charger les articles.");
        if (active) setArticles(result.articles);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateArticle = (patch) => {
    setArticle((current) => ({ ...current, ...patch }));
    setNotice("");
  };

  const updateBlock = (index, patch) => {
    setArticle((current) => ({
      ...current,
      blocks: current.blocks.map((block, blockIndex) =>
        blockIndex === index ? { ...block, ...patch } : block,
      ),
    }));
    setNotice("");
  };

  const moveBlock = (from, to) => {
    if (to < 0 || to >= article.blocks.length) return;
    const blocks = [...article.blocks];
    const [block] = blocks.splice(from, 1);
    blocks.splice(to, 0, block);
    updateArticle({ blocks });
  };

  const addBlock = (kind) => {
    const block =
      kind === "image"
        ? { kind, src: "", alt: "", caption: "" }
        : kind === "heading"
          ? { kind, level: 2, text: "" }
          : { kind, text: "" };
    updateArticle({ blocks: [...article.blocks, block] });
  };

  const uploadImage = async (file, onUploaded) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.set("file", file);
      const response = await fetch("/api/admin/images", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Impossible d’envoyer l’image.");
      onUploaded(result.url);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
    }
  };

  const saveArticle = async (status) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const payload = { ...article, status };
      const response = await fetch(
        article._id ? `/api/admin/articles/${article._id}` : "/api/admin/articles",
        {
          method: article._id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Impossible d’enregistrer l’article.");
      setArticle(result.article);
      setNotice(status === "published" ? "Article publié." : "Brouillon enregistré.");
      await loadArticles();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteArticle = async (item) => {
    if (!window.confirm(`Supprimer « ${item.title} » ? Cette action est définitive.`)) return;

    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/articles/${item._id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Impossible de supprimer l’article.");
      if (article?._id === item._id) setArticle(null);
      setNotice("Article supprimé.");
      await loadArticles();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setBusy(false);
    }
  };

  const startNewArticle = () => {
    setArticle(blankArticle());
    setError("");
    setNotice("");
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 6 } }}>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={2} sx={{ mb: 4 }}>
        <Box>
          <Typography component="h1" variant="h3" fontWeight={800}>
            Éditeur du blog
          </Typography>
          <Typography color="text.secondary">
            Articles en blocs · glissez les blocs pour les réordonner
          </Typography>
        </Box>
        <Button startIcon={<AddRounded />} variant="contained" onClick={startNewArticle}>
          Nouvel article
        </Button>
      </Stack>

      {error && <Typography role="alert" color="error" sx={{ mb: 2 }}>{error}</Typography>}
      {notice && <Typography role="status" color="success.main" sx={{ mb: 2 }}>{notice}</Typography>}

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "280px minmax(0, 1fr)" }, gap: 3 }}>
        <Card variant="outlined" sx={{ alignSelf: "start" }}>
          <CardContent>
            <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>Articles</Typography>
            {articles.length === 0 && (
              <Typography variant="body2" color="text.secondary">Aucun article enregistré.</Typography>
            )}
            <Stack spacing={1}>
              {articles.map((item) => (
                <Stack key={item._id} direction="row" alignItems="center" spacing={0.5}>
                  <Button
                    variant={article?._id === item._id ? "contained" : "outlined"}
                    onClick={async () => {
                      setError("");
                      try {
                        const response = await fetch(`/api/admin/articles/${item._id}`, { cache: "no-store" });
                        const result = await response.json();
                        if (!response.ok) throw new Error(result.error || "Impossible de charger l’article.");
                        setArticle(result.article);
                      } catch (loadError) {
                        setError(loadError.message);
                      }
                    }}
                    sx={{ flex: 1, minWidth: 0, justifyContent: "space-between", textAlign: "left", textTransform: "none" }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography noWrap variant="body2">{item.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {localeNames[item.locale]} · {item.status === "published" ? "Publié" : "Brouillon"}
                      </Typography>
                    </Box>
                    <Chip size="small" label={item.locale.toUpperCase()} />
                  </Button>
                  <IconButton
                    aria-label={`Supprimer ${item.title}`}
                    title="Supprimer l’article"
                    color="error"
                    disabled={busy}
                    onClick={() => deleteArticle(item)}
                  >
                    <DeleteOutlineRounded />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {!article ? (
          <Card variant="outlined">
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Typography color="text.secondary">
                Créez un article ou choisissez-en un dans la liste.
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Box component="form" onSubmit={(event) => event.preventDefault()}>
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction={{ xs: "column", md: "row" }} gap={2}>
                    <TextField sx={{ flex: 3 }} label="Titre" value={article.title} onChange={(event) => updateArticle({ title: event.target.value })} required />
                    <FormControl>
                      <InputLabel id="article-locale-label">Langue</InputLabel>
                      <Select
                        labelId="article-locale-label"
                        label="Langue"
                        value={article.locale}
                        onChange={(event) => updateArticle({ locale: event.target.value })}
                      >
                        {Object.entries(localeNames).map(([locale, name]) => (
                          <MenuItem key={locale} value={locale}>{name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Stack>
                  <TextField label="Slug" value={article.slug} onChange={(event) => updateArticle({ slug: event.target.value })} required helperText="Identique pour les traductions afin de relier leurs hreflang." />
                  <TextField label="Résumé SEO" value={article.description} onChange={(event) => updateArticle({ description: event.target.value })} required multiline minRows={2} />
                  <TextField label="Catégorie" value={article.category} onChange={(event) => updateArticle({ category: event.target.value })} required />
                  <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} gap={2}>
                    <Button component="label" variant="outlined" startIcon={<ImageOutlined />}>
                      {article.coverImage ? "Remplacer l’image de couverture" : "Ajouter une couverture"}
                      <input
                        hidden
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        onChange={(event) => uploadImage(event.target.files?.[0], (url) => updateArticle({ coverImage: url }))}
                      />
                    </Button>
                    {article.coverImage && (
                      <Box component="img" src={article.coverImage} alt="" sx={{ maxHeight: 90, maxWidth: 160, objectFit: "cover", borderRadius: 1 }} />
                    )}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
              <Button size="small" variant="outlined" onClick={() => addBlock("heading")}>+ Titre</Button>
              <Button size="small" variant="outlined" onClick={() => addBlock("paragraph")}>+ Paragraphe</Button>
              <Button size="small" variant="outlined" onClick={() => addBlock("image")}>+ Image</Button>
              <Chip label={`${wordCount} mots`} variant="outlined" />
            </Stack>

            <Stack spacing={2}>
              {article.blocks.map((block, index) => (
                <Card
                  key={`${block.kind}-${index}`}
                  variant="outlined"
                  draggable
                  onDragStart={() => setDraggedBlock(index)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    if (draggedBlock !== null) moveBlock(draggedBlock, index);
                    setDraggedBlock(null);
                  }}
                  onDragEnd={() => setDraggedBlock(null)}
                  sx={{ opacity: draggedBlock === index ? 0.55 : 1, cursor: "grab" }}
                >
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Chip size="small" label={block.kind === "heading" ? "Titre" : block.kind === "image" ? "Image" : "Paragraphe"} />
                      <Stack direction="row">
                        <Button aria-label="Monter le bloc" size="small" disabled={index === 0} onClick={() => moveBlock(index, index - 1)}><ArrowUpwardRounded /></Button>
                        <Button aria-label="Descendre le bloc" size="small" disabled={index === article.blocks.length - 1} onClick={() => moveBlock(index, index + 1)}><ArrowDownwardRounded /></Button>
                        <Button
                          aria-label="Supprimer le bloc"
                          size="small"
                          color="error"
                          disabled={article.blocks.length === 1}
                          onClick={() => updateArticle({ blocks: article.blocks.filter((_, blockIndex) => blockIndex !== index) })}
                        >
                          <DeleteOutlineRounded />
                        </Button>
                      </Stack>
                    </Stack>
                    {block.kind === "image" ? (
                      <Stack spacing={2}>
                        <Button component="label" variant="outlined" startIcon={<ImageOutlined />}>
                          Choisir une image
                          <input
                            hidden
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            onChange={(event) => uploadImage(event.target.files?.[0], (url) => updateBlock(index, { src: url }))}
                          />
                        </Button>
                        {block.src && <Box component="img" src={block.src} alt={block.alt} sx={{ maxHeight: 320, maxWidth: "100%", objectFit: "contain", alignSelf: "flex-start" }} />}
                        <TextField label="Texte alternatif (obligatoire)" value={block.alt} onChange={(event) => updateBlock(index, { alt: event.target.value })} required />
                        <TextField label="Légende" value={block.caption} onChange={(event) => updateBlock(index, { caption: event.target.value })} />
                      </Stack>
                    ) : (
                      <Stack spacing={2}>
                        {block.kind === "heading" && (
                          <FormControl size="small">
                            <InputLabel id={`heading-level-${index}`}>Niveau</InputLabel>
                            <Select
                              labelId={`heading-level-${index}`}
                              label="Niveau"
                              value={block.level}
                              onChange={(event) => updateBlock(index, { level: event.target.value })}
                            >
                              <MenuItem value={2}>H2</MenuItem>
                              <MenuItem value={3}>H3</MenuItem>
                            </Select>
                          </FormControl>
                        )}
                        <TextField
                          label={block.kind === "heading" ? "Titre" : "Texte"}
                          value={block.text}
                          onChange={(event) => updateBlock(index, { text: event.target.value })}
                          multiline={block.kind === "paragraph"}
                          minRows={block.kind === "paragraph" ? 4 : 1}
                          required
                        />
                      </Stack>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Stack>

            <Divider sx={{ my: 3 }} />
            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Button disabled={busy} startIcon={<SaveRounded />} variant="outlined" onClick={() => saveArticle("draft")}>
                Enregistrer le brouillon
              </Button>
              <Button disabled={busy} variant="contained" onClick={() => saveArticle("published")}>
                Publier
              </Button>
            </Stack>
          </Box>
        )}
      </Box>
    </Container>
  );
}
