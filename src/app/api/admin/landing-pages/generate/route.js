import GeneratedLandingPage from "@/models/GeneratedLandingPage";
import { connectToDatabase } from "@/lib/mongodb";
import {
  landingPageCopySimilarity,
  landingPagePhotos,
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
export const maxDuration = 120;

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
  const keyword = typeof input?.keyword === "string" ? input.keyword.trim() : "";
  const location = typeof input?.location === "string" ? input.location.trim() : "";
  if (keyword.length < 2 || keyword.length > 120 || location.length < 2 || location.length > 100) {
    return json({ error: "Renseignez un mot-clé et une localité valides." }, 400);
  }

  try {
    await connectToDatabase();
    const existingPages = await GeneratedLandingPage.find({})
      .select("slug keyword location title heading intro sections faqs status")
      .lean();
    const existingStaticPages = [
      ...nationalKeywordPages.map(({ slug }) => getNationalPage(slug)),
      ...localCities.map(({ slug }) => getCityPage(slug)),
    ];
    const existingTopics = [
      ...existingPages
      .filter((page) => page.status === "published")
      .map(({ keyword: pageKeyword, location: pageLocation, title }) => ({
        keyword: pageKeyword,
        location: pageLocation,
        title,
      })),
      ...existingStaticPages.map((page) => ({
        keyword: page.keyword,
        location: page.place,
        title: page.title,
      })),
    ];
    const { copy, usedModels, failedModels } = await generateLandingPageCopy({
      keyword,
      location,
      existingTopics,
    });

    const pageCopy = {
      ...copy,
      keyword,
      location,
      photos: landingPagePhotos.map((photo) => ({
        ...photo,
        alt: `${photo.alt} — ${location}`,
      })),
      status: "draft",
    };
    const validated = validateLandingPageInput({
      ...pageCopy,
      slug: "brouillon",
    });
    if (validated.error) {
      return json({ error: `Le contenu généré doit être corrigé : ${validated.error}` }, 502);
    }

    const similarPage = [...existingPages, ...existingStaticPages].find(
      (page) => landingPageCopySimilarity(pageCopy, page) >= 0.52,
    );
    if (similarPage) {
      return json({
        error: "Le contenu ressemble trop à une autre LP. Relancez la génération pour obtenir un texte plus distinct.",
        usedModels,
        failedModels,
      }, 422);
    }

    const baseSlug =
      `${slugify(keyword)}-${slugify(location)}`.slice(0, 160).replace(/-+$/, "") ||
      "page-locale";
    const existingSlugs = new Set(existingPages.map((page) => page.slug));
    let slug = baseSlug;
    let suffix = 2;
    while (existingSlugs.has(slug)) {
      const ending = `-${suffix}`;
      slug = `${baseSlug.slice(0, 160 - ending.length).replace(/-+$/, "")}${ending}`;
      suffix += 1;
    }

    return json({
      page: { ...validated.page, slug },
      usedModels,
      failedModels,
    });
  } catch (error) {
    console.error("Unable to generate a landing page.", { error: error.message });
    if (error.message.includes("Aucun modèle OpenRouter")) {
      return json({ error: error.message }, 502);
    }
    return json({ error: "Impossible de préparer la génération de la page." }, 500);
  }
}
