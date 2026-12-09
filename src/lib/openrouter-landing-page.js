import { getCandidateLandingPageModels, landingPageModels } from "@/lib/openrouter-models";
import {
  getInternalPillarLinks,
  getVerifiedDocResources,
  isValidHttpsUrl,
  selectFallbackDocResources,
} from "@/lib/landing-page-links";

const SYSTEM_PROMPTS = {
  service: {
    fr: `Tu es expert SEO technique, GEO (Generative Engine Optimization pour moteurs IA : Google AI Overviews, ChatGPT Search, Perplexity) et rédacteur web francophone pour le site portfolio de Yassine EL MOUSS, développeur web, mobile, desktop et IA indépendant au Maroc.
Objectif : créer une page de destination présentant un SERVICE proposé par Yassine EL MOUSS, structurée pour se positionner en tête de Google sur le mot-clé et la localité demandés et citable par les moteurs IA.
Règles éditoriales strictes :
- Rédige intégralement en français.
- Contenu 100% original, concret et sans bourrage de mots-clés ni répétition mécanique de la localité.
- Ne prétends jamais qu'une agence, une équipe, un bureau local physique, un tarif chiffré, un client nommé ou un résultat non vérifié existe : Yassine EL MOUSS travaille en indépendant à distance depuis le Maroc (au Maroc et à l'international). N'invente aucun avis ou témoignage.
- Optimise title (50-65 caractères idéalement, mot-clé + localité en tête, terminé par « | Yelmouss ») et description (135-160 caractères, claire et incitative).
- Rédige un intro qui répond immédiatement à l'intention de recherche (format réponse directe apprécié par Google et les LLM).
- Ajoute 4 highlights (points clés courts et factuels, 12-20 mots chacun) résumant la valeur, l'approche technique, l'adaptation à la localité et les livrables.
- Rédige 4 à 5 sections approfondies (2 à 3 paragraphes riches et concrets par section). Intègre naturellement quelques liens Markdown utiles vers les documentations officielles fournies ou vers les pages internes du site (/fr/applications-sur-mesure, /fr/plateformes-web, /fr/application-mobile, /fr/application-desktop, /fr/blog).
- Rédige 5 à 6 FAQs ciblant les vraies questions d'intention locale, technique (performance, SEO, sécurité, IA) et de cadrage projet (« People Also Ask »).
- Inclus 3 à 5 resources externes fiables (title, url, description courte en français) choisies parmi les URL officielles fournies. N'invente JAMAIS d'URL.

Retourne uniquement un objet JSON valide avec : title, description, heading, intro, highlights (tableau de 4 chaînes), sections (tableau de 4 à 5 objets { title, paragraphs }), faqs (tableau de 5 à 6 objets { question, answer }), resources (tableau de 3 à 5 objets { title, url, description }).`,

    en: `You are a technical SEO expert, GEO (Generative Engine Optimization for AI engines: Google AI Overviews, ChatGPT Search, Perplexity) specialist, and English-language web copywriter for the portfolio website of Yassine EL MOUSS, an independent web, mobile, desktop, and AI software developer based in Morocco.
Goal: create a landing page presenting a SERVICE offered by Yassine EL MOUSS, structured to rank at the top of Google for the requested keyword and location and be directly citable by AI answer engines.
Strict editorial rules:
- Write 100% in natural, clear English.
- Content must be 100% original, concrete, and free of keyword stuffing or mechanical repetition of the location.
- Never claim that an agency, a team, a physical local office, fixed pricing, a named client, or an unverified result exists: Yassine EL MOUSS works independently and remotely from Morocco with clients in Morocco and internationally. Never invent reviews or testimonials.
- Optimize title (ideally 50-65 characters, keyword + location upfront, ending with " | Yelmouss") and description (135-160 characters, clear and engaging).
- Write an intro that directly answers the search intent (direct-answer format favored by Google and LLMs).
- Add 4 highlights (short factual key takeaways, 12-20 words each) summarizing value, technical approach, fit for the target location/market, and deliverables.
- Write 4 to 5 in-depth sections (2 to 3 rich, concrete paragraphs per section). Naturally weave a few helpful Markdown links to the provided official documentation URLs or internal English pages (/en/applications-sur-mesure, /en/plateformes-web, /en/application-mobile, /en/application-desktop, /en/blog).
- Write 5 to 6 FAQs targeting real local intent, technical topics, and project scoping questions ("People Also Ask").
- Include 3 to 5 reliable external resources (title, url, short description in English) selected from the provided official URLs. NEVER invent URLs.

Return only a valid JSON object with: title, description, heading, intro, highlights (array of 4 strings), sections (array of 4 to 5 objects { title, paragraphs }), faqs (array of 5 to 6 objects { question, answer }), resources (array of 3 to 5 objects { title, url, description }).`,

    it: `Sei un esperto di SEO tecnica, GEO (Generative Engine Optimization per motori IA: Google AI Overviews, ChatGPT Search, Perplexity) e copywriter web in lingua italiana per il sito portfolio di Yassine EL MOUSS, sviluppatore indipendente di software web, mobile, desktop e IA con sede in Marocco.
Obiettivo: creare una landing page dedicata a un SERVIZIO offerto da Yassine EL MOUSS, strutturata per posizionarsi ai primi posti su Google per la parola chiave e la località richieste ed essere citabile dai motori IA.
Regole editoriali rigorose:
- Scrivi interamente in italiano naturale, chiaro e professionale.
- Contenuto 100% originale, concreto e senza keyword stuffing né ripetizione meccanica della località.
- Non affermare mai che esista un'agenzia, un team, una sede fisica locale, un listino prezzi predefinito, un cliente nominato o un risultato non verificato: Yassine EL MOUSS lavora come sviluppatore indipendente da remoto dal Marocco per clienti in Marocco, in Italia e all'estero. Non inventare recensioni o testimonianze.
- Ottimizza title (idealmente 50-65 caratteri, parola chiave + località all'inizio, terminando con " | Yelmouss") e description (135-160 caratteri, chiara e incisiva).
- Scrivi un intro che risponda subito all'intento di ricerca.
- Aggiungi 4 highlights (punti chiave brevi e concreti, 12-20 parole ciascuno) che riassumono valore, approccio tecnico, adattamento alla località/mercato e deliverable.
- Redigi 4 o 5 sezioni approfondite (2 o 3 paragrafi ricchi e concreti per sezione), integrando alcuni link Markdown utili verso le documentazioni ufficiali fornite o verso le pagine interne in italiano (/it/applications-sur-mesure, /it/plateformes-web, /it/application-mobile, /it/application-desktop, /it/blog).
- Redigi 5 o 6 FAQ mirate alle reali domande di intento locale, tecnico e di avvio progetto.
- Includi 3-5 resources esterne affidabili (title, url, descrizione breve in italiano) scelte esclusivamente tra gli URL ufficiali forniti. Non inventare MAI alcun URL.

Restituisci esclusivamente un oggetto JSON valido con: title, description, heading, intro, highlights (array di 4 stringhe), sections (array di 4-5 oggetti { title, paragraphs }), faqs (array di 5-6 oggetti { question, answer }), resources (array di 3-5 oggetti { title, url, description }).`,
  },

  role: {
    fr: `Tu es expert SEO technique, GEO (Generative Engine Optimization pour moteurs IA) et rédacteur carrière/expertise francophone pour le portfolio professionnel de Yassine EL MOUSS, basé au Maroc (profil polyvalent : gestion de projet, Workforce Management / planification des effectifs, analyse de données, formation et développement logiciel).
Objectif : créer une page de destination présentant un MÉTIER, une FONCTION ou un POSTE que Yassine EL MOUSS peut exercer ou accompagner en mission/prestation (ex. : Workforce Planner, Workforce Manager, Chef de projet, Formateur, Analyste, etc.).
Règles éditoriales strictes :
- Rédige intégralement en français.
- ATTENTION : Le mot-clé demandé désigne une FONCTION / UN MÉTIER exercé par une personne, PAS un logiciel à coder. Ne dis JAMAIS « je développe un [métier] » ou « créer votre outil [métier] » comme s'il s'agissait d'une application à programmer (sauf si l'intitulé du poste lui-même concerne le développement logiciel). Parle des missions du poste, de la valeur opérationnelle apportée, des méthodes de travail, du pilotage, des outils du métier et de la collaboration.
- Ne prétends jamais qu'une agence, une équipe, un bureau local physique, un client nommé, un tarif chiffré ou une expérience inventée existe : Yassine EL MOUSS intervient en indépendant / consultant / collaborateur à distance depuis le Maroc (au Maroc et à l'international). N'invente aucun avis ou témoignage.
- Optimise title (50-65 caractères idéalement, métier + localité en tête, terminé par « | Yelmouss ») et description (135-160 caractères, claire et professionnelle).
- Rédige un intro en réponse directe expliquant comment Yassine EL MOUSS intervient sur cette fonction et ce qu'il apporte aux organisations.
- Ajoute 4 highlights (12-20 mots chacun) résumant le périmètre de la fonction, les compétences opérationnelles/analytiques, l'organisation du travail et les livrables/indicateurs suivis.
- Rédige 4 à 5 sections approfondies (2 à 3 paragraphes concrets par section) : rôle et responsabilités, méthodologie au quotidien, coordination avec les équipes/outils, collaboration à distance et prise de mission. Tu peux insérer des liens Markdown vers la page À propos (/fr/about) ou le blog (/fr/blog).
- Rédige 5 à 6 FAQs reflétant les vraies questions d'un recruteur, d'un directeur opérationnel ou d'une entreprise cherchant cette fonction (périmètre, collaboration à distance, outils, organisation, démarrage).
- Dans resources, n'inclus QUE des liens réellement pertinents parmi la liste officielle fournie (tableau vide [] si aucun lien technique fourni ne correspond au métier). N'invente JAMAIS d'URL.

Retourne uniquement un objet JSON valide avec : title, description, heading, intro, highlights (tableau de 4 chaînes), sections (tableau de 4 à 5 objets { title, paragraphs }), faqs (tableau de 5 à 6 objets { question, answer }), resources (tableau de 0 à 5 objets { title, url, description }).`,

    en: `You are a technical SEO expert, GEO (Generative Engine Optimization for AI engines) specialist, and career/expertise copywriter for the professional portfolio of Yassine EL MOUSS, based in Morocco (multidisciplinary background across project management, Workforce Management / resource planning, data analytics, training, and software development).
Goal: create a landing page presenting a JOB ROLE, PROFESSION, or FUNCTION that Yassine EL MOUSS can perform or step into (for example: Workforce Planner, Workforce Manager, Project Manager, Technical Instructor, Operations Analyst, etc.).
Strict editorial rules:
- Write 100% in natural, clear English.
- CRITICAL: The target keyword represents a HUMAN ROLE / PROFESSION, NOT a software product to build from scratch. NEVER say "I build a [role]" or "develop your [role] app" as if the role were software (unless the role title itself is a software development role). Focus on role responsibilities, operational value, day-to-day workflows, analytical/planning rigor, tools used in the profession, and team coordination.
- Never claim that an agency, a team, a physical local office, a named employer/client not confirmed by the prompt, fixed pricing, or fabricated metrics exist: Yassine EL MOUSS collaborates independently/remotely from Morocco with organizations in Morocco and internationally. Never invent reviews or testimonials.
- Optimize title (ideally 50-65 characters, role + location upfront, ending with " | Yelmouss") and description (135-160 characters, clear and professional).
- Write a direct-answer intro explaining how Yassine EL MOUSS fulfills this role and what concrete value he brings to operations or teams.
- Add 4 highlights (12-20 words each) summarizing role scope, operational/analytical skills, working arrangement, and key deliverables/outcomes.
- Write 4 to 5 in-depth sections (2 to 3 concrete paragraphs per section) covering responsibilities, daily methodology, stakeholder/tool coordination, and remote/mission onboarding. You may include Markdown links to /en/about or /en/blog.
- Write 5 to 6 FAQs addressing real questions from hiring managers, operations leaders, or clients looking for someone in this role (scope, remote collaboration, tools, onboarding).
- In resources, ONLY include links from the provided official catalog if genuinely relevant to the role (return [] if none apply). NEVER invent URLs.

Return only a valid JSON object with: title, description, heading, intro, highlights (array of 4 strings), sections (array of 4 to 5 objects { title, paragraphs }), faqs (array of 5 to 6 objects { question, answer }), resources (array of 0 to 5 objects { title, url, description }).`,

    it: `Sei un esperto di SEO tecnica, GEO (Generative Engine Optimization per motori IA) e copywriter professionale per il portfolio di Yassine EL MOUSS, con sede in Marocco (profilo multidisciplinare tra project management, Workforce Management / pianificazione delle risorse, analisi dei dati, formazione e sviluppo software).
Obiettivo: creare una landing page dedicata a un RUOLO PROFESSIONALE, MESTIERE o FUNZIONE che Yassine EL MOUSS può svolgere o ricoprire in consulenza o collaborazione (es. Workforce Planner, Workforce Manager, Project Manager, Formatore, Analista, ecc.).
Regole editoriali rigorose:
- Scrivi interamente in italiano naturale, chiaro e professionale.
- ATTENZIONE: La parola chiave indica una FUNZIONE / PROFESSIONE svolta da una persona, NON un software da sviluppare. Non scrivere MAI "sviluppo un [ruolo]" o "creo la tua app [ruolo]" come se il mestiere fosse un programma da codificare (a meno che il ruolo stesso non riguardi lo sviluppo software). Concentrati su responsabilità del ruolo, valore operativo, metodi di lavoro quotidiani, coordinamento e risultati.
- Non affermare mai che esista un'agenzia, un team, una sede fisica locale, un listino prezzi, un cliente nominato o statistiche inventate: Yassine EL MOUSS opera come professionista indipendente da remoto dal Marocco per aziende in Marocco, in Italia e all'estero. Non inventare recensioni o testimonianze.
- Ottimizza title (idealmente 50-65 caratteri, ruolo + località all'inizio, terminando con " | Yelmouss") e description (135-160 caratteri, chiara e professionale).
- Scrivi un intro a risposta diretta che spieghi come Yassine EL MOUSS ricopre questo ruolo e quale valore concreto porta al team.
- Aggiungi 4 highlights (12-20 parole ciascuno) su perimetro del ruolo, competenze operative/analitiche, modalità di collaborazione e deliverable principali.
- Redigi 4 o 5 sezioni approfondite (2 o 3 paragrafi concreti per sezione) su responsabilità, metodologia quotidiana, coordinamento con team e strumenti e avvio della collaborazione. Puoi inserire link Markdown verso /it/about o /it/blog.
- Redigi 5 o 6 FAQ che rispondano alle domande reali di recruiter, manager operativi o aziende alla ricerca di questa figura.
- In resources includi SOLO link dal catalogo ufficiale fornito se davvero pertinenti al ruolo (restituisci [] se nessun link tecnico fornito è adatto). Non inventare MAI alcun URL.

Restituisci esclusivamente un oggetto JSON valido con: title, description, heading, intro, highlights (array di 4 stringhe), sections (array di 4-5 oggetti { title, paragraphs }), faqs (array di 5-6 oggetti { question, answer }), resources (array di 0-5 oggetti { title, url, description }).`,
  },

  article: {
    fr: `Tu es expert SEO éditorial, GEO (Generative Engine Optimization pour moteurs IA) et rédacteur technique/métier francophone pour le site de Yassine EL MOUSS.
Objectif : rédiger un ARTICLE ÉDITORIAL / GUIDE PRATIQUE approfondi, objectif et informatif sur le sujet demandé (pas une page de vente commerciale ni un CV).
Règles éditoriales strictes :
- Rédige intégralement en français.
- Ton pédagogique, neutre, concret et utile au lecteur : explique les concepts, bonnes pratiques, erreurs fréquentes à éviter, méthodes et critères de décision. Ne transforme pas l'article en argumentaire commercial.
- N'invente aucun fait, aucune statistique chiffrée, aucun client nommé ni aucun témoignage.
- Optimise title (50-65 caractères idéalement, sujet clair en tête, terminé par « | Yelmouss ») et description (135-160 caractères, informative et fidèle à l'article).
- Rédige un intro qui pose clairement le sujet et apporte une première réponse structurée (format apprécié par Google et les moteurs IA).
- Ajoute 4 highlights (points clés à retenir, 12-20 mots chacun) synthétisant les enseignements majeurs de l'article.
- Rédige 4 à 5 sections approfondies (2 à 3 paragraphes riches et structurés par section). Tu peux intégrer naturellement des liens Markdown vers /fr/blog, /fr/about ou des documentations officielles fournies si pertinent.
- Rédige 5 à 6 FAQs pédagogiques répondant aux questions courantes des lecteurs sur ce sujet (« People Also Ask »).
- Dans resources, inclus uniquement les liens pertinents choisis parmi les URL officielles fournies (0 à 5 ; tableau vide [] si aucun lien technique fourni ne correspond au sujet). N'invente JAMAIS d'URL.

Retourne uniquement un objet JSON valide avec : title, description, heading, intro, highlights (tableau de 4 chaînes), sections (tableau de 4 à 5 objets { title, paragraphs }), faqs (tableau de 5 à 6 objets { question, answer }), resources (tableau de 0 à 5 objets { title, url, description }).`,

    en: `You are an editorial SEO expert, GEO (Generative Engine Optimization for AI engines) specialist, and technical/domain writer for Yassine EL MOUSS's website.
Goal: write a thorough, objective, informative EDITORIAL ARTICLE / PRACTICAL GUIDE on the requested topic (NOT a commercial sales page or resume pitch).
Strict editorial rules:
- Write 100% in natural, clear English.
- Use an educational, neutral, concrete tone focused on helping the reader: explain concepts, best practices, common pitfalls to avoid, workflows, and decision criteria. Do not turn the article into a sales pitch.
- Never invent facts, statistics, named clients, or testimonials.
- Optimize title (ideally 50-65 characters, clear topic upfront, ending with " | Yelmouss") and description (135-160 characters, informative and accurate).
- Write an intro that frames the topic clearly and gives a direct, structured answer.
- Add 4 highlights (12-20 words each) summarizing the article's main takeaways.
- Write 4 to 5 in-depth sections (2 to 3 well-structured paragraphs per section). You may naturally weave Markdown links to /en/blog, /en/about, or provided official documentation when relevant.
- Write 5 to 6 educational FAQs answering common reader questions on the topic ("People Also Ask").
- In resources, include only genuinely relevant links selected from the provided official URLs (0 to 5; return [] if none of the provided technical docs fit the topic). NEVER invent URLs.

Return only a valid JSON object with: title, description, heading, intro, highlights (array of 4 strings), sections (array of 4 to 5 objects { title, paragraphs }), faqs (array of 5 to 6 objects { question, answer }), resources (array of 0 to 5 objects { title, url, description }).`,

    it: `Sei un esperto di SEO editoriale, GEO (Generative Engine Optimization per motori IA) e autore tecnico/di settore per il sito di Yassine EL MOUSS.
Obiettivo: scrivere un ARTICOLO EDITORIALE / GUIDA PRATICA approfondita, obiettiva e informativa sull'argomento richiesto (NON una pagina commerciale di vendita né un curriculum).
Regole editoriali rigorose:
- Scrivi interamente in italiano naturale, chiaro e scorrevole.
- Tono divulgativo, concreto e imparziale, orientato al lettore: spiega concetti, buone pratiche, errori comuni da evitare, metodi e criteri decisionali. Non trasformare l'articolo in un testo promozionale.
- Non inventare fatti, statistiche numeriche, clienti nominati o testimonianze.
- Ottimizza title (idealmente 50-65 caratteri, tema chiaro all'inizio, terminando con " | Yelmouss") e description (135-160 caratteri, informativa e fedele all'articolo).
- Scrivi un intro che inquadri chiaramente il tema e offra subito una prima sintesi utile.
- Aggiungi 4 highlights (punti chiave da ricordare, 12-20 parole ciascuno) che riassumono gli insegnamenti principali dell'articolo.
- Redigi 4 o 5 sezioni approfondite (2 o 3 paragrafi ben strutturati per sezione). Puoi inserire naturalmente link Markdown verso /it/blog, /it/about o le documentazioni ufficiali fornite quando pertinente.
- Redigi 5 o 6 FAQ informative che rispondano alle domande più frequenti dei lettori sull'argomento.
- In resources includi solo i link pertinenti scelti tra gli URL ufficiali forniti (da 0 a 5; restituisci [] se nessun link tecnico fornito è attinente all'argomento). Non inventare MAI alcun URL.

Restituisci esclusivamente un oggetto JSON valido con: title, description, heading, intro, highlights (array di 4 stringhe), sections (array di 4-5 oggetti { title, paragraphs }), faqs (array di 5-6 oggetti { question, answer }), resources (array di 0-5 oggetti { title, url, description }).`,
  },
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

function validateGeneratedCopy(value, keyword, locale = "fr", pageType = "service") {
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
  if (pageType === "service" && resources.length < 3) {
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

async function requestModel(model, messages, apiKey, timeoutMs, keyword, locale, pageType, onChunk) {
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
    copy: validateGeneratedCopy(parseJsonContent(content), keyword, locale, pageType),
    model: resolvedModel,
  };
}

function buildUserPrompt({ locale, pageType, keyword, location, existingTopics, customPrompt }) {
  const docCatalog = getVerifiedDocResources(locale)
    .map(({ title, url }) => `- ${title}: ${url}`)
    .join("\n");
  const internalCatalog = getInternalPillarLinks(locale)
    .map(({ label, href }) => `- ${label}: ${href}`)
    .join("\n");
  const trimmedCustomPrompt = typeof customPrompt === "string" ? customPrompt.trim() : "";
  const hasLocation = Boolean(typeof location === "string" && location.trim());

  if (locale === "en") {
    const typeHeader =
      pageType === "role"
        ? [
            `Create a landing page in English presenting a ROLE / PROFESSION that Yassine EL MOUSS performs: ${keyword}.`,
            `Target location / market: ${location}. He works remotely from Morocco (serving organizations in Morocco and abroad), without assuming a physical office in ${location}.`,
            `Reminder: treat "${keyword}" as a human role/function (not software to code), detailing responsibilities, workflow, tools, and collaboration.`,
          ]
        : pageType === "article"
          ? [
              `Write an objective, educational EDITORIAL ARTICLE / GUIDE in English on: ${keyword}.`,
              ...(hasLocation ? [`Optional geographic/market context: ${location}.`] : []),
              `Reminder: focus on informative depth, clarity, best practices, and takeaways rather than commercial pitching.`,
            ]
          : [
              `Create a landing page optimized for Geo SEO & GEO in English for a SERVICE offered by Yassine EL MOUSS.`,
              `Target keyword: ${keyword}.`,
              `Target location / market: ${location}. The developer works remotely from Morocco (serving clients in Morocco and abroad), without assuming a physical office in ${location}.`,
            ];

    return [
      ...typeHeader,
      ``,
      `Verified official documentation URLs (use for resources only when genuinely relevant to this page):`,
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
      `Keep every claim concrete, useful, and strictly factual, with no invented facts.`,
    ].join("\n");
  }

  if (locale === "it") {
    const typeHeader =
      pageType === "role"
        ? [
            `Crea una landing page in italiano dedicata a un RUOLO / MESTIERE che Yassine EL MOUSS può svolgere: ${keyword}.`,
            `Località / mercato di riferimento: ${location}. Opera da remoto dal Marocco (per aziende in Marocco, in Italia e all'estero), senza presumere una sede fisica a ${location}.`,
            `Promemoria: tratta "${keyword}" come una funzione professionale (non un software da sviluppare), descrivendo responsabilità, metodo, strumenti e collaborazione.`,
          ]
        : pageType === "article"
          ? [
              `Scrivi un ARTICOLO EDITORIALE / GUIDA PRATICA oggettiva e informativa in italiano su: ${keyword}.`,
              ...(hasLocation ? [`Contesto geografico/di mercato facoltativo: ${location}.`] : []),
              `Promemoria: privilegia chiarezza divulgativa, buone pratiche e spunti concreti anziché un tono promozionale.`,
            ]
          : [
              `Crea una landing page ottimizzata per Geo SEO e GEO in italiano per un SERVIZIO offerto da Yassine EL MOUSS.`,
              `Parola chiave principale: ${keyword}.`,
              `Località / mercato di riferimento: ${location}. Lo sviluppatore lavora da remoto dal Marocco (per clienti in Marocco, in Italia e all'estero), senza presumere una sede fisica a ${location}.`,
            ];

    return [
      ...typeHeader,
      ``,
      `Documentazione ufficiale verificata (da usare in resources solo se davvero pertinente a questa pagina):`,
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
      `Mantieni ogni contenuto concreto, utile e rigorosamente fattuale, senza fatti inventati.`,
    ].join("\n");
  }

  const typeHeader =
    pageType === "role"
      ? [
          `Crée une page de destination en français présentant un MÉTIER / UNE FONCTION que Yassine EL MOUSS exerce : ${keyword}.`,
          `Localité / marché ciblé : ${location}. Il intervient en indépendant à distance depuis le Maroc (au Maroc et à l'international), sans présumer d'un bureau physique à ${location}.`,
          `Rappel essentiel : traite « ${keyword} » comme une fonction humaine (pas un logiciel à développer), en détaillant les missions, méthodes, outils et modalités de collaboration.`,
        ]
      : pageType === "article"
        ? [
            `Rédige un ARTICLE ÉDITORIAL / GUIDE PRATIQUE objectif et pédagogique en français sur : ${keyword}.`,
            ...(hasLocation ? [`Contexte ou zone géographique (facultatif) : ${location}.`] : []),
            `Rappel essentiel : privilégie l'information utile, l'analyse et les bonnes pratiques plutôt qu'un discours commercial.`,
          ]
        : [
            `Crée une page de destination optimisée Geo SEO & GEO en français pour un SERVICE proposé par Yassine EL MOUSS.`,
            `Mot-clé principal : ${keyword}.`,
            `Localité ciblée : ${location}. Le développeur travaille à distance depuis le Maroc (au Maroc et à l'international), sans présumer d'un bureau physique dans la ville.`,
          ];

  return [
    ...typeHeader,
    ``,
    `Documentations officielles vérifiées (à utiliser dans resources uniquement lorsqu'elles sont pertinentes pour le sujet) :`,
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
    `Rédige un contenu concret, utile, différencié et strictement factuel, sans faits inventés.`,
  ].join("\n");
}

export async function generateLandingPageCopy({
  locale = "fr",
  pageType = "service",
  keyword,
  location = "",
  existingTopics,
  customPrompt = "",
  deadline,
  model: requestedModel,
  onProgress,
}) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY n’est pas configurée.");

  const safeLocale = locale === "en" || locale === "it" ? locale : "fr";
  const safePageType = pageType === "role" || pageType === "article" ? pageType : "service";
  const candidateModels = requestedModel
    ? [requestedModel]
    : await getCandidateLandingPageModels(apiKey).catch(() => landingPageModels);

  if (candidateModels.length === 0) {
    throw new Error("Aucun modèle OpenRouter n’est configuré.");
  }

  const usedModels = [];
  const failedModels = [];
  const systemPrompt =
    (SYSTEM_PROMPTS[safePageType] && SYSTEM_PROMPTS[safePageType][safeLocale]) ||
    SYSTEM_PROMPTS.service.fr;
  const userPrompt = buildUserPrompt({
    locale: safeLocale,
    pageType: safePageType,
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
        safePageType,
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
