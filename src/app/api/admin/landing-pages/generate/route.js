import GeneratedLandingPage from "@/models/GeneratedLandingPage";
import { routing } from "@/i18n/routing";
import { connectToDatabase } from "@/lib/mongodb";
import {
  LANDING_PAGE_TYPES,
  ensureLandingPageIndexes,
  landingPageCopySimilarity,
  pickLandingPagePhotos,
  validateLandingPageInput,
} from "@/lib/generated-landing-pages";
import { getAdminSession } from "@/lib/require-admin";
import { generateLandingPageCopy } from "@/lib/openrouter-landing-page";
import {
  getCityPage,
  getNationalPage,
  localCities,
  nationalKeywordPages,
} from "@/lib/local-seo-pages";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function runGeneration({
  locale,
  pageType,
  keyword,
  location,
  requestedModel,
  preferredPhotos,
  customPrompt,
  deadline,
  onProgress,
}) {
  onProgress?.({
    percent: 2,
    message: requestedModel ? `Préparation (${requestedModel})…` : "Connexion et préparation des pages…",
  });

  await connectToDatabase();
  await ensureLandingPageIndexes();
  const existingPages = await GeneratedLandingPage.find({})
    .select("slug locale pageType keyword location title heading intro sections faqs status")
    .lean();
  const sameLocalePages = existingPages.filter((page) => (page.locale || "fr") === locale);
  const existingStaticPages =
    locale === "fr"
      ? [
          ...nationalKeywordPages.map(({ slug }) => getNationalPage(slug)),
          ...localCities.map(({ slug }) => getCityPage(slug)),
        ]
      : [];
  const existingTopics = [
    ...sameLocalePages
      .filter((page) => page.status === "published")
      .map(({ pageType: existingType, keyword: pageKeyword, location: pageLocation, title }) => ({
        pageType: existingType || "service",
        keyword: pageKeyword,
        location: pageLocation || "",
        title,
      })),
    ...existingStaticPages.map((page) => ({
      pageType: "service",
      keyword: page.keyword,
      location: page.place,
      title: page.title,
    })),
  ];
  onProgress?.({ percent: 5, message: "Pages existantes chargées." });

  const { copy, usedModels, failedModels } = await generateLandingPageCopy({
    locale,
    pageType,
    keyword,
    location,
    existingTopics,
    customPrompt,
    deadline,
    model: requestedModel || undefined,
    onProgress: ({ index, total, model, status, chars }) => {
      const completed = status === "running" || status === "streaming" ? index - 1 : index;
      const percent = 5 + Math.round((completed / total) * 80);
      const message = status === "running"
        ? `Modèle ${index}/${total} : ${model}`
        : status === "streaming"
          ? `Rédaction en cours (${chars} car.)…`
          : status === "limited"
            ? "Temps disponible écoulé sur cet appel."
            : status === "success"
              ? `Modèle ${index}/${total} terminé.`
              : `Modèle ${index}/${total} indisponible, passage au suivant.`;
      onProgress?.({ percent, message });
    },
  });

  onProgress?.({ percent: 90, message: "Vérification de l’originalité du texte…" });
  const pageCopy = {
    ...copy,
    locale,
    pageType,
    keyword,
    location,
    photos: pickLandingPagePhotos({ location, count: 3, preferredSources: preferredPhotos, locale }),
    status: "draft",
  };
  const draftSlug = locale === "en" ? "draft" : locale === "it" ? "bozza" : "brouillon";
  const validated = validateLandingPageInput({
    ...pageCopy,
    slug: draftSlug,
  });
  if (validated.error) {
    return {
      ok: false,
      retryable: true,
      error: `Le contenu généré doit être corrigé : ${validated.error}`,
    };
  }

  const similarPage = [...sameLocalePages, ...existingStaticPages].find(
    (page) => landingPageCopySimilarity(pageCopy, page) >= 0.52,
  );
  if (similarPage) {
    return {
      ok: false,
      retryable: true,
      error: "Le contenu ressemble trop à une autre LP.",
    };
  }

  const fallbackBaseSlug =
    locale === "en" ? "landing-page" : locale === "it" ? "pagina-locale" : "page-locale";
  const slugParts = [slugify(keyword), location ? slugify(location) : ""].filter(Boolean);
  const baseSlug =
    slugParts.join("-").slice(0, 160).replace(/-+$/, "") || fallbackBaseSlug;
  const existingSlugs = new Set(sameLocalePages.map((page) => page.slug));
  let slug = baseSlug;
  let suffix = 2;
  while (existingSlugs.has(slug)) {
    const ending = `-${suffix}`;
    slug = `${baseSlug.slice(0, 160 - ending.length).replace(/-+$/, "")}${ending}`;
    suffix += 1;
  }

  return {
    ok: true,
    page: { ...validated.page, slug },
    usedModels,
    failedModels,
  };
}

function formatGenerationError(error) {
  const rawMessage = error instanceof Error ? error.message : "";
  const isConfigError = rawMessage.startsWith("OPENROUTER_API_KEY");
  const message =
    isConfigError ||
    rawMessage.startsWith("Aucun modèle OpenRouter") ||
    rawMessage.startsWith("Le temps disponible") ||
    rawMessage.startsWith("OpenRouter") ||
    rawMessage.startsWith("Le modèle")
      ? rawMessage
      : "Impossible de préparer la génération de la page.";
  return {
    retryable: !isConfigError,
    errorStatus: error?.status || null,
    error: message,
  };
}

function progressResponse(run) {
  const encoder = new TextEncoder();
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      const send = (event) => {
        if (cancelled) return;
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        } catch {
          cancelled = true;
        }
      };

      Promise.resolve()
        .then(() => run(send))
        .catch((error) => {
          console.error("Unable to stream landing page generation.", {
            error: error.message,
          });
          send({ type: "error", retryable: true, error: "Impossible de générer la page." });
        })
        .finally(() => {
          if (!cancelled) controller.close();
        });
    },
    cancel() {
      cancelled = true;
    },
  });

  return new Response(body, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "X-Accel-Buffering": "no",
    },
  });
}

export async function POST(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);
  if (!process.env.OPENROUTER_API_KEY) {
    return json({ error: "OPENROUTER_API_KEY n’est pas configurée." }, 503);
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Le corps de la requête doit être un JSON valide." }, 400);
  }
  const locale =
    input?.locale === undefined || input?.locale === null || input?.locale === ""
      ? routing.defaultLocale
      : typeof input.locale === "string"
        ? input.locale.trim().toLowerCase()
        : "";
  if (!routing.locales.includes(locale)) {
    return json({ error: "Langue invalide : choisissez fr, en ou it." }, 400);
  }
  const pageType =
    input?.pageType === undefined || input?.pageType === null || input?.pageType === ""
      ? "service"
      : typeof input.pageType === "string"
        ? input.pageType.trim().toLowerCase()
        : "";
  if (!LANDING_PAGE_TYPES.includes(pageType)) {
    return json({ error: "Type de page invalide : choisissez service, role ou article." }, 400);
  }
  const keyword = typeof input?.keyword === "string" ? input.keyword.trim() : "";
  const location = typeof input?.location === "string" ? input.location.trim() : "";
  const requestedModel = typeof input?.model === "string" ? input.model.trim() : "";
  const customPrompt = typeof input?.customPrompt === "string" ? input.customPrompt.trim() : "";
  const preferredPhotos = Array.isArray(input?.photos) ? input.photos.slice(0, 3) : [];
  if (keyword.length < 2 || keyword.length > 120) {
    return json({ error: "Renseignez un sujet ou mot-clé valide (2 à 120 caractères)." }, 400);
  }
  if (pageType === "article") {
    if (location.length > 100) {
      return json({ error: "La localité ne doit pas dépasser 100 caractères." }, 400);
    }
  } else if (location.length < 2 || location.length > 100) {
    return json({ error: "Renseignez une localité valide (2 à 100 caractères)." }, 400);
  }
  if (requestedModel.length > 160) {
    return json({ error: "Nom de modèle invalide." }, 400);
  }
  if (customPrompt.length > 1000) {
    return json({ error: "Les instructions complémentaires ne doivent pas dépasser 1000 caractères." }, 400);
  }

  const deadline = Date.now() + 45000;

  if (requestedModel) {
    try {
      const outcome = await runGeneration({
        locale,
        pageType,
        keyword,
        location,
        requestedModel,
        preferredPhotos,
        customPrompt,
        deadline,
      });
      if (!outcome.ok) {
        return json({ error: outcome.error, retryable: outcome.retryable }, 422);
      }
      return json({
        page: outcome.page,
        usedModels: outcome.usedModels,
        failedModels: outcome.failedModels,
      });
    } catch (error) {
      console.error("Unable to generate a landing page.", {
        model: requestedModel,
        error: error.message,
        status: error?.status,
      });
      const details = formatGenerationError(error);
      return json(details, details.retryable ? 422 : 503);
    }
  }

  return progressResponse(async (send) => {
    try {
      const outcome = await runGeneration({
        locale,
        pageType,
        keyword,
        location,
        requestedModel: "",
        preferredPhotos,
        customPrompt,
        deadline,
        onProgress: (event) => send({ type: "progress", ...event }),
      });
      if (!outcome.ok) {
        send({ type: "error", retryable: outcome.retryable, error: outcome.error });
        return;
      }
      send({
        type: "result",
        percent: 100,
        message: "Brouillon généré.",
        page: outcome.page,
        usedModels: outcome.usedModels,
        failedModels: outcome.failedModels,
      });
    } catch (error) {
      console.error("Unable to generate a landing page.", { error: error.message, status: error?.status });
      send({ type: "error", ...formatGenerationError(error) });
    }
  });
}
