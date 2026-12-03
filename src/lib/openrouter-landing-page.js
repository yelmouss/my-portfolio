import { landingPageModels } from "@/lib/openrouter-models";
import {
  INTERNAL_PILLAR_LINKS,
  VERIFIED_DOC_RESOURCES,
  isValidHttpsUrl,
  selectFallbackDocResources,
} from "@/lib/landing-page-links";

const systemPrompt = `Tu es expert SEO technique, GEO (Generative Engine Optimization pour moteurs IA : Google AI Overviews, ChatGPT Search, Perplexity) et rédacteur web francophone pour le site portfolio de Yassine EL MOUSS, développeur web, mobile, desktop et IA indépendant au Maroc.
Objectif : créer une page de destination hautement utile, structurée pour se positionner en tête de Google sur le mot-clé et la localité demandés (Geo SEO local + national Maroc) et citable directement par les moteurs de recherche IA.
Règles éditoriales strictes :
- Contenu 100% original, concret et sans bourrage de mots-clés ni répétition mécanique de la ville.
- Ne prétends jamais qu'une agence, une équipe, un bureau local physique, un tarif chiffré, un client nommé ou un résultat non vérifié existe : Yassine EL MOUSS travaille en indépendant à distance depuis le Maroc. N'invente aucun avis ou témoignage.
- Optimise title (50-65 caractères idéalement, mot-clé + localité en tête, terminé par « | Yelmouss ») et description (135-160 caractères, claire et incitative).
- Rédige un intro qui répond immédiatement à l'intention de recherche (format réponse directe apprécié par Google et les LLM).
- Ajoute 4 highlights (points clés courts et factuels, 12-20 mots chacun) résumant la valeur, l'approche technique, l'adaptation à la localité et les livrables.
- Rédige 4 à 5 sections approfondies (2 à 3 paragraphes riches et concrets par section). Tu peux intégrer naturellement quelques liens Markdown utiles dans les paragraphes vers les documentations officielles fournies (MDN, Next.js, web.dev, IA, Google Search Central…) ou vers les pages internes du site (/fr/applications-sur-mesure, /fr/plateformes-web, /fr/application-mobile, /fr/application-desktop, /fr/blog).
- Rédige 5 à 6 FAQs ciblant les vraies questions d'intention locale, technique (performance, SEO, sécurité, IA) et de cadrage projet (« People Also Ask »).
- Inclus 3 à 5 resources externes fiables (title, url, description courte en français) choisies parmi les URL officielles fournies (MDN, Next.js, web.dev, IA, Google Search Central, Schema.org, OWASP…). N'invente JAMAIS d'URL.

Retourne uniquement un objet JSON valide avec : title, description, heading, intro, highlights (tableau de 4 chaînes), sections (tableau de 4 à 5 objets { title, paragraphs }), faqs (tableau de 5 à 6 objets { question, answer }), resources (tableau de 3 à 5 objets { title, url, description }).`;

function parseJsonContent(value) {
  const content = typeof value === "string"
    ? value
    : Array.isArray(value)
      ? value.map((part) => part.text || "").join("")
      : "";
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("Le modèle n’a pas retourné de contenu JSON.");
  return JSON.parse(content.slice(start, end + 1));
}

function validateGeneratedCopy(value, keyword) {
  if (
    !value ||
    typeof value.title !== "string" ||
    typeof value.description !== "string" ||
    typeof value.heading !== "string" ||
    typeof value.intro !== "string" ||
    !Array.isArray(value.sections) ||
    !Array.isArray(value.faqs)
  ) {
    throw new Error("Le modèle a retourné un contenu incomplet.");
  }

  const rawHighlights = Array.isArray(value.highlights)
    ? value.highlights
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter((item) => item.length >= 8 && item.length <= 240)
        .slice(0, 6)
    : [];

  const validResources = Array.isArray(value.resources)
    ? value.resources
        .filter((item) => item && typeof item.title === "string" && isValidHttpsUrl(item.url))
        .map((item) => ({
          title: item.title.trim().slice(0, 180),
          url: item.url.trim(),
          description:
            typeof item.description === "string" ? item.description.trim().slice(0, 320) : "",
        }))
        .filter((item) => item.title.length >= 4)
        .slice(0, 6)
    : [];

  const seenUrls = new Set(validResources.map((item) => item.url));
  const resources = [...validResources];
  if (resources.length < 3) {
    for (const fallback of selectFallbackDocResources(keyword, 5)) {
      if (resources.length >= 4) break;
      if (!seenUrls.has(fallback.url)) {
        seenUrls.add(fallback.url);
        resources.push(fallback);
      }
    }
  }

  const copy = {
    title: value.title.trim(),
    description: value.description.trim(),
    heading: value.heading.trim(),
    intro: value.intro.trim(),
    highlights: rawHighlights,
    sections: value.sections.map(({ title, paragraphs }) => ({
      title: typeof title === "string" ? title.trim() : "",
      paragraphs: Array.isArray(paragraphs)
        ? paragraphs.map((paragraph) => (typeof paragraph === "string" ? paragraph.trim() : ""))
        : [],
    })),
    faqs: value.faqs.map(({ question, answer }) => ({
      question: typeof question === "string" ? question.trim() : "",
      answer: typeof answer === "string" ? answer.trim() : "",
    })),
    resources,
  };
  if (
    copy.title.length < 10 ||
    copy.title.length > 180 ||
    copy.description.length < 40 ||
    copy.description.length > 320 ||
    copy.heading.length < 8 ||
    copy.heading.length > 180 ||
    copy.intro.length < 60 ||
    copy.intro.length > 1200 ||
    copy.sections.length < 2 ||
    copy.sections.length > 6 ||
    copy.faqs.length < 3 ||
    copy.faqs.length > 8 ||
    copy.sections.some((section) =>
      section.title.length < 4 ||
      section.title.length > 180 ||
      section.paragraphs.length < 1 ||
      section.paragraphs.length > 4 ||
      section.paragraphs.some((paragraph) => paragraph.length < 30 || paragraph.length > 2000),
    ) ||
    copy.faqs.some((faq) =>
      faq.question.length < 8 ||
      faq.question.length > 240 ||
      faq.answer.length < 20 ||
      faq.answer.length > 1200,
    )
  ) {
    throw new Error("Le modèle a retourné un contenu hors des limites attendues.");
  }
  return copy;
}

async function requestModel(model, messages, apiKey, timeoutMs, keyword) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://www.yelmouss.ma",
      "X-Title": "Yelmouss Landing Page Generator",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 3200,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`OpenRouter a répondu avec le statut ${response.status}.`);
  }
  const content = result?.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenRouter n’a retourné aucun texte.");
  return {
    copy: validateGeneratedCopy(parseJsonContent(content), keyword),
    model: result.model || model,
  };
}

export async function generateLandingPageCopy({
  keyword,
  location,
  existingTopics,
  deadline,
  onProgress,
}) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY n’est pas configurée.");

  if (landingPageModels.length === 0) {
    throw new Error("Aucun modèle OpenRouter n’est configuré dans landingPageModels.");
  }

  const usedModels = [];
  const failedModels = [];
  const docCatalog = VERIFIED_DOC_RESOURCES.map(({ title, url }) => `- ${title}: ${url}`).join("\n");
  const internalCatalog = INTERNAL_PILLAR_LINKS.map(({ label, href }) => `- ${label}: ${href}`).join("\n");
  const userPrompt = [
    `Crée une page de destination optimisée Geo SEO & GEO (moteurs IA).`,
    `Mot-clé principal : ${keyword}.`,
    `Localité ciblée : ${location} (Maroc). Le développeur travaille à distance depuis le Maroc, sans présumer d'un bureau physique dans la ville.`,
    ``,
    `Documentations officielles vérifiées à utiliser pour resources (et éventuellement en liens Markdown [texte](url) utiles dans les paragraphes) :`,
    docCatalog,
    ``,
    `Pages internes du site pour le maillage interne (liens Markdown [texte](/fr/...) quand c'est pertinent) :`,
    internalCatalog,
    ``,
    `Sujets déjà couverts sur le site (ne pas reprendre leurs formulations ni leur angle) : ${JSON.stringify(existingTopics)}`,
    ``,
    `Rédige des conseils concrets, utiles et différenciés pour ce service à ${location}, sans faits inventés.`,
  ].join("\n");

  for (let index = 0; index < landingPageModels.length; index += 1) {
    const model = landingPageModels[index];
    const modelRemaining = deadline - Date.now();
    if (modelRemaining < 1000) {
      onProgress?.({ index, total: landingPageModels.length, model: null, status: "limited" });
      break;
    }

    onProgress?.({ index: index + 1, total: landingPageModels.length, model, status: "running" });
    try {
      const { copy, model: usedModel } = await requestModel(
        model,
        [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        apiKey,
        Math.min(25000, modelRemaining),
        keyword,
      );
      usedModels.push(usedModel);
      onProgress?.({ index: index + 1, total: landingPageModels.length, model: usedModel, status: "success" });
      return { copy, usedModels, failedModels };
    } catch (error) {
      failedModels.push(model);
      console.error("OpenRouter landing page model failed.", {
        model,
        error: error instanceof Error ? error.message : String(error),
      });
      onProgress?.({ index: index + 1, total: landingPageModels.length, model, status: "failed" });
    }
  }

  throw new Error("Aucun modèle OpenRouter n’a pu générer un brouillon valide.");
}
