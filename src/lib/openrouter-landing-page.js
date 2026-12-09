import { getCandidateLandingPageModels, landingPageModels } from "@/lib/openrouter-models";
import {
  getInternalPillarLinks,
  getVerifiedDocResources,
  isValidHttpsUrl,
  selectFallbackDocResources,
} from "@/lib/landing-page-links";

const SYSTEM_PROMPTS = {
  fr: `Tu es expert SEO technique, GEO (Generative Engine Optimization pour moteurs IA : Google AI Overviews, ChatGPT Search, Perplexity) et rédacteur web francophone pour le site portfolio de Yassine EL MOUSS, développeur web, mobile, desktop et IA indépendant au Maroc.
Objectif : créer une page de destination hautement utile, structurée pour se positionner en tête de Google sur le mot-clé et la localité demandés (Geo SEO local / international) et citable directement par les moteurs de recherche IA.
Règles éditoriales strictes :
- Rédige intégralement en français.
- Contenu 100% original, concret et sans bourrage de mots-clés ni répétition mécanique de la localité.
- Ne prétends jamais qu'une agence, une équipe, un bureau local physique, un tarif chiffré, un client nommé ou un résultat non vérifié existe : Yassine EL MOUSS travaille en indépendant à distance depuis le Maroc (au Maroc et à l'international). N'invente aucun avis ou témoignage.
- Optimise title (50-65 caractères idéalement, mot-clé + localité en tête, terminé par « | Yelmouss ») et description (135-160 caractères, claire et incitative).
- Rédige un intro qui répond immédiatement à l'intention de recherche (format réponse directe apprécié par Google et les LLM).
- Ajoute 4 highlights (points clés courts et factuels, 12-20 mots chacun) résumant la valeur, l'approche technique, l'adaptation à la localité et les livrables.
- Rédige 4 à 5 sections approfondies (2 à 3 paragraphes riches et concrets par section). Tu peux intégrer naturellement quelques liens Markdown utiles dans les paragraphes vers les documentations officielles fournies (MDN, Next.js, web.dev, IA, Google Search Central…) ou vers les pages internes du site (/fr/applications-sur-mesure, /fr/plateformes-web, /fr/application-mobile, /fr/application-desktop, /fr/blog).
- Rédige 5 à 6 FAQs ciblant les vraies questions d'intention locale, technique (performance, SEO, sécurité, IA) et de cadrage projet (« People Also Ask »).
- Inclus 3 à 5 resources externes fiables (title, url, description courte en français) choisies parmi les URL officielles fournies (MDN, Next.js, web.dev, IA, Google Search Central, Schema.org, OWASP…). N'invente JAMAIS d'URL.

Retourne uniquement un objet JSON valide avec : title, description, heading, intro, highlights (tableau de 4 chaînes), sections (tableau de 4 à 5 objets { title, paragraphs }), faqs (tableau de 5 à 6 objets { question, answer }), resources (tableau de 3 à 5 objets { title, url, description }).`,

  en: `You are a technical SEO expert, GEO (Generative Engine Optimization for AI engines: Google AI Overviews, ChatGPT Search, Perplexity) specialist, and English-language web copywriter for the portfolio website of Yassine EL MOUSS, an independent web, mobile, desktop, and AI software developer based in Morocco.
Goal: create a highly useful landing page structured to rank at the top of Google for the requested keyword and location (Geo SEO) and to be directly citable by AI answer engines.
Strict editorial rules:
- Write 100% in natural, clear English.
- Content must be 100% original, concrete, and free of keyword stuffing or mechanical repetition of the location.
- Never claim that an agency, a team, a physical local office, fixed pricing, a named client, or an unverified result exists: Yassine EL MOUSS works independently and remotely from Morocco with clients in Morocco and internationally. Never invent reviews or testimonials.
- Optimize title (ideally 50-65 characters, keyword + location upfront, ending with " | Yelmouss") and description (135-160 characters, clear and engaging).
- Write an intro that directly answers the search intent (direct-answer format favored by Google and LLMs).
- Add 4 highlights (short factual key takeaways, 12-20 words each) summarizing value, technical approach, fit for the target location/market, and deliverables.
- Write 4 to 5 in-depth sections (2 to 3 rich, concrete paragraphs per section). You may naturally weave a few helpful Markdown links in the paragraphs to the provided official documentation URLs (MDN, Next.js, web.dev, AI, Google Search Central...) or to the site's internal English pages (/en/applications-sur-mesure, /en/plateformes-web, /en/application-mobile, /en/application-desktop, /en/blog).
- Write 5 to 6 FAQs targeting real local intent, technical topics (performance, SEO, security, AI), and project scoping questions ("People Also Ask").
- Include 3 to 5 reliable external resources (title, url, short description in English) selected from the provided official URLs (MDN, Next.js, web.dev, AI, Google Search Central, Schema.org, OWASP...). NEVER invent URLs.

Return only a valid JSON object with: title, description, heading, intro, highlights (array of 4 strings), sections (array of 4 to 5 objects { title, paragraphs }), faqs (array of 5 to 6 objects { question, answer }), resources (array of 3 to 5 objects { title, url, description }).`,

  it: `Sei un esperto di SEO tecnica, GEO (Generative Engine Optimization per motori IA: Google AI Overviews, ChatGPT Search, Perplexity) e copywriter web in lingua italiana per il sito portfolio di Yassine EL MOUSS, sviluppatore indipendente di software web, mobile, desktop e IA con sede in Marocco.
Obiettivo: creare una landing page altamente utile, strutturata per posizionarsi ai primi posti su Google per la parola chiave e la località richieste (Geo SEO) ed essere citabile direttamente dai motori di ricerca IA.
Regole editoriali rigorose:
- Scrivi interamente in italiano naturale, chiaro e professionale.
- Contenuto 100% originale, concreto e senza keyword stuffing né ripetizione meccanica della località.
- Non affermare mai che esista un'agenzia, un team, una sede fisica locale, un listino prezzi predefinito, un cliente nominato o un risultato non verificato: Yassine EL MOUSS lavora come sviluppatore indipendente da remoto dal Marocco per clienti in Marocco, in Italia e all'estero. Non inventare recensioni o testimonianze.
- Ottimizza title (idealmente 50-65 caratteri, parola chiave + località all'inizio, terminando con " | Yelmouss") e description (135-160 caratteri, chiara e incisiva).
- Scrivi un intro che risponda subito all'intento di ricerca (formato risposta diretta apprezzato da Google e dagli LLM).
- Aggiungi 4 highlights (punti chiave brevi e concreti, 12-20 parole ciascuno) che riassumono valore, approccio tecnico, adattamento alla località/mercato e deliverable.
- Redigi 4 o 5 sezioni approfondite (2 o 3 paragrafi ricchi e concreti per sezione). Puoi integrare in modo naturale alcuni link Markdown utili nei paragrafi verso le documentazioni ufficiali fornite (MDN, Next.js, web.dev, IA, Google Search Central…) o verso le pagine interne in italiano (/it/applications-sur-mesure, /it/plateformes-web, /it/application-mobile, /it/application-desktop, /it/blog).
- Redigi 5 o 6 FAQ mirate alle reali domande di intento locale, tecnico (prestazioni, SEO, sicurezza, IA) e di avvio progetto ("People Also Ask").
- Includi 3-5 resources esterne affidabili (title, url, descrizione breve in italiano) scelte esclusivamente tra gli URL ufficiali forniti (MDN, Next.js, web.dev, IA, Google Search Central, Schema.org, OWASP…). Non inventare MAI alcun URL.

Restituisci esclusivamente un oggetto JSON valido con: title, description, heading, intro, highlights (array di 4 stringhe), sections (array di 4-5 oggetti { title, paragraphs }), faqs (array di 5-6 oggetti { question, answer }), resources (array di 3-5 oggetti { title, url, description }).`,
};

function clampAtWord(value, maxLength) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (trimmed.length <= maxLength) return trimmed;
  const slice = trimmed.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice).trim();
}

function parseJsonContent(value) {
  const raw = typeof value === "string"
    ? value
    : Array.isArray(value)
      ? value.map((part) => part.text || "").join("")
      : "";
  const content = raw
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("Le modèle n’a pas retourné de contenu JSON.");
  return JSON.parse(content.slice(start, end + 1));
}

function validateGeneratedCopy(value, keyword, locale = "fr") {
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
        .map((item) => clampAtWord(item, 240))
        .filter((item) => item.length >= 8)
        .slice(0, 6)
    : [];

  const validResources = Array.isArray(value.resources)
    ? value.resources
        .filter((item) => item && typeof item.title === "string" && isValidHttpsUrl(item.url))
        .map((item) => ({
          title: clampAtWord(item.title, 180),
          url: item.url.trim(),
          description:
            typeof item.description === "string" ? clampAtWord(item.description, 320) : "",
        }))
        .filter((item) => item.title.length >= 4)
        .slice(0, 6)
    : [];

  const seenUrls = new Set(validResources.map((item) => item.url));
  const resources = [...validResources];
  if (resources.length < 3) {
    for (const fallback of selectFallbackDocResources(keyword, 5, locale)) {
      if (resources.length >= 4) break;
      if (!seenUrls.has(fallback.url)) {
        seenUrls.add(fallback.url);
        resources.push(fallback);
      }
    }
  }

  const copy = {
    title: clampAtWord(value.title, 180),
    description: clampAtWord(value.description, 320),
    heading: clampAtWord(value.heading, 180),
    intro: clampAtWord(value.intro, 1200),
    highlights: rawHighlights,
    sections: value.sections
      .slice(0, 6)
      .map(({ title, paragraphs }) => ({
        title: clampAtWord(title, 180),
        paragraphs: Array.isArray(paragraphs)
          ? paragraphs
              .filter((paragraph) => typeof paragraph === "string")
              .map((paragraph) => clampAtWord(paragraph, 2000))
              .filter((paragraph) => paragraph.length >= 30)
              .slice(0, 4)
          : [],
      }))
      .filter((section) => section.title.length >= 4 && section.paragraphs.length >= 1),
    faqs: value.faqs
      .slice(0, 8)
      .map(({ question, answer }) => ({
        question: clampAtWord(question, 240),
        answer: clampAtWord(answer, 1200),
      }))
      .filter((faq) => faq.question.length >= 8 && faq.answer.length >= 20),
    resources,
  };
  if (
    copy.title.length < 10 ||
    copy.description.length < 40 ||
    copy.heading.length < 8 ||
    copy.intro.length < 60 ||
    copy.sections.length < 2 ||
    copy.faqs.length < 3
  ) {
    throw new Error("Le modèle a retourné un contenu hors des limites attendues.");
  }
  return copy;
}

async function readOpenRouterStream(response, onChunk) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("OpenRouter n’a retourné aucun flux de réponse.");

  const decoder = new TextDecoder();
  let buffer = "";
  let content = "";
  let resolvedModel = null;
  let lastProgressAt = 0;

  const processLine = (line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(":")) {
      const now = Date.now();
      if (now - lastProgressAt >= 1500) {
        lastProgressAt = now;
        onChunk?.(content.length);
      }
      return;
    }
    if (!trimmed.startsWith("data:")) return;
    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") return;

    let payload;
    try {
      payload = JSON.parse(data);
    } catch {
      return;
    }
    if (payload.error) {
      const error = new Error(payload.error.message || "Erreur OpenRouter pendant la génération.");
      error.status = payload.error.code;
      throw error;
    }
    if (payload.model) resolvedModel = payload.model;
    const delta = payload.choices?.[0]?.delta;
    if (typeof delta?.content === "string") {
      content += delta.content;
    }
    const now = Date.now();
    if (now - lastProgressAt >= 1200) {
      lastProgressAt = now;
      onChunk?.(content.length);
    }
  };

  while (true) {
    const { value, done } = await reader.read();
    buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    lines.forEach(processLine);
    if (done) break;
  }
  if (buffer.trim()) processLine(buffer);

  return { content, resolvedModel };
}

async function requestModel(model, messages, apiKey, timeoutMs, keyword, locale, onChunk) {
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
      stream: true,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    const detail = errorPayload?.error?.message ? ` (${errorPayload.error.message})` : "";
    const error = new Error(`OpenRouter a répondu avec le statut ${response.status}${detail}.`);
    error.status = response.status;
    throw error;
  }

  const contentType = response.headers.get("content-type") || "";
  let content = "";
  let resolvedModel = model;

  if (contentType.includes("text/event-stream")) {
    const streamed = await readOpenRouterStream(response, onChunk);
    content = streamed.content;
    if (streamed.resolvedModel) resolvedModel = streamed.resolvedModel;
  } else {
    const result = await response.json().catch(() => null);
    content = result?.choices?.[0]?.message?.content || "";
    if (result?.model) resolvedModel = result.model;
  }

  if (!content) throw new Error("OpenRouter n’a retourné aucun texte.");
  return {
    copy: validateGeneratedCopy(parseJsonContent(content), keyword, locale),
    model: resolvedModel,
  };
}

function buildUserPrompt({ locale, keyword, location, existingTopics, customPrompt }) {
  const docCatalog = getVerifiedDocResources(locale)
    .map(({ title, url }) => `- ${title}: ${url}`)
    .join("\n");
  const internalCatalog = getInternalPillarLinks(locale)
    .map(({ label, href }) => `- ${label}: ${href}`)
    .join("\n");
  const trimmedCustomPrompt = typeof customPrompt === "string" ? customPrompt.trim() : "";

  if (locale === "en") {
    return [
      `Create a landing page optimized for Geo SEO & GEO (AI answer engines) in English.`,
      `Target keyword: ${keyword}.`,
      `Target location / market: ${location}. The developer works remotely from Morocco (serving clients in Morocco and abroad), without assuming a physical office in ${location}.`,
      ``,
      `Verified official documentation URLs to use for resources (and optionally as helpful Markdown links [text](url) in paragraphs):`,
      docCatalog,
      ``,
      `Internal website pages for internal linking (Markdown links [text](/en/...) where relevant):`,
      internalCatalog,
      ``,
      `Topics already covered on the site in English (do not reuse their wording or angle): ${JSON.stringify(existingTopics)}`,
      ...(trimmedCustomPrompt
        ? [
            ``,
            `Additional editorial notes and instructions (follow as long as they remain factual and compliant with the rules above):`,
            trimmedCustomPrompt,
          ]
        : []),
      ``,
      `Write concrete, useful, differentiated advice for this service in ${location}, with no invented facts.`,
    ].join("\n");
  }

  if (locale === "it") {
    return [
      `Crea una landing page ottimizzata per Geo SEO e GEO (motori IA) in italiano.`,
      `Parola chiave principale: ${keyword}.`,
      `Località / mercato di riferimento: ${location}. Lo sviluppatore lavora da remoto dal Marocco (per clienti in Marocco, in Italia e all'estero), senza presumere una sede fisica a ${location}.`,
      ``,
      `Documentazione ufficiale verificata da usare per resources (e facoltativamente come link Markdown [testo](url) utili nei paragrafi):`,
      docCatalog,
      ``,
      `Pagine interne del sito per il collegamento interno (link Markdown [testo](/it/...) quando pertinente):`,
      internalCatalog,
      ``,
      `Argomenti già trattati sul sito in italiano (non ripeterne formulazioni o taglio): ${JSON.stringify(existingTopics)}`,
      ...(trimmedCustomPrompt
        ? [
            ``,
            `Indicazioni e istruzioni aggiuntive dell'editore (da rispettare purché restino fattuali e conformi alle regole sopra):`,
            trimmedCustomPrompt,
          ]
        : []),
      ``,
      `Scrivi consigli concreti, utili e differenziati per questo servizio a ${location}, senza fatti inventati.`,
    ].join("\n");
  }

  return [
    `Crée une page de destination optimisée Geo SEO & GEO (moteurs IA) en français.`,
    `Mot-clé principal : ${keyword}.`,
    `Localité ciblée : ${location}. Le développeur travaille à distance depuis le Maroc (au Maroc et à l'international), sans présumer d'un bureau physique dans la ville.`,
    ``,
    `Documentations officielles vérifiées à utiliser pour resources (et éventuellement en liens Markdown [texte](url) utiles dans les paragraphes) :`,
    docCatalog,
    ``,
    `Pages internes du site pour le maillage interne (liens Markdown [texte](/fr/...) quand c'est pertinent) :`,
    internalCatalog,
    ``,
    `Sujets déjà couverts sur le site en français (ne pas reprendre leurs formulations ni leur angle) : ${JSON.stringify(existingTopics)}`,
    ...(trimmedCustomPrompt
      ? [
          ``,
          `Précisions et consignes complémentaires demandées par l'éditeur (à respecter tant qu'elles restent factuelles et conformes aux règles éditoriales ci-dessus) :`,
          trimmedCustomPrompt,
        ]
      : []),
    ``,
    `Rédige des conseils concrets, utiles et différenciés pour ce service à ${location}, sans faits inventés.`,
  ].join("\n");
}

export async function generateLandingPageCopy({
  locale = "fr",
  keyword,
  location,
  existingTopics,
  customPrompt = "",
  deadline,
  model: requestedModel,
  onProgress,
}) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY n’est pas configurée.");

  const safeLocale = locale === "en" || locale === "it" ? locale : "fr";
  const candidateModels = requestedModel
    ? [requestedModel]
    : await getCandidateLandingPageModels(apiKey).catch(() => landingPageModels);

  if (candidateModels.length === 0) {
    throw new Error("Aucun modèle OpenRouter n’est configuré.");
  }

  const usedModels = [];
  const failedModels = [];
  const systemPrompt = SYSTEM_PROMPTS[safeLocale] || SYSTEM_PROMPTS.fr;
  const userPrompt = buildUserPrompt({
    locale: safeLocale,
    keyword,
    location,
    existingTopics,
    customPrompt,
  });

  let lastError = null;
  for (let index = 0; index < candidateModels.length; index += 1) {
    const model = candidateModels[index];
    const modelRemaining = deadline - Date.now();
    if (modelRemaining < 1000) {
      onProgress?.({ index, total: candidateModels.length, model: null, status: "limited" });
      break;
    }

    onProgress?.({ index: index + 1, total: candidateModels.length, model, status: "running" });
    try {
      const { copy, model: usedModel } = await requestModel(
        model,
        [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        apiKey,
        Math.min(42000, modelRemaining),
        keyword,
        safeLocale,
        (chars) => {
          onProgress?.({
            index: index + 1,
            total: candidateModels.length,
            model,
            status: "streaming",
            chars,
          });
        },
      );
      usedModels.push(usedModel);
      onProgress?.({ index: index + 1, total: candidateModels.length, model: usedModel, status: "success" });
      return { copy, usedModels, failedModels };
    } catch (error) {
      lastError = error;
      failedModels.push(model);
      console.error("OpenRouter landing page model failed.", {
        model,
        status: error?.status,
        error: error instanceof Error ? error.message : String(error),
      });
      onProgress?.({
        index: index + 1,
        total: candidateModels.length,
        model,
        status: "failed",
        errorStatus: error?.status,
        errorMessage: error instanceof Error ? error.message : String(error),
      });
    }
  }

  const finalError = new Error(
    lastError?.message || "Aucun modèle OpenRouter n’a pu générer un brouillon valide.",
  );
  finalError.status = lastError?.status;
  throw finalError;
}
