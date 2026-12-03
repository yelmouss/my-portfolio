import { landingPageModels } from "@/lib/openrouter-models";

export { landingPageModels } from "@/lib/openrouter-models";

const systemPrompt = `Tu es rédacteur SEO francophone pour le site portfolio de Yassine EL MOUSS, développeur web et logiciel indépendant au Maroc.
Rédige un contenu original, utile et naturel, sans bourrage de mots-clés ni répétition artificielle de la localité. Ne prétends pas qu'une agence, une équipe, un bureau local, un tarif, une disponibilité, un client ou un résultat existe si ce n'est pas indiqué dans les données. N'invente aucun avis ou témoignage : les vrais avis Google seront chargés séparément sur la page.
La page doit réellement répondre à l'intention de recherche et différencier le service et la localité dans chaque section. Évite les formules génériques recyclables et toute reprise de texte des autres pages.
Retourne uniquement un objet JSON valide contenant title, description, heading, intro, sections (tableau de 4 objets avec title et paragraphs, 2 paragraphes distincts par section) et faqs (tableau de 4 objets question/answer).`;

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

function validateGeneratedCopy(value) {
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
  const copy = {
    title: value.title.trim(),
    description: value.description.trim(),
    heading: value.heading.trim(),
    intro: value.intro.trim(),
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

async function requestModel(model, messages, apiKey, timeoutMs) {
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
      temperature: 0.75,
      max_tokens: 1800,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`OpenRouter a répondu avec le statut ${response.status}.`);
  }
  const content = result?.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenRouter n’a retourné aucun texte.");
  return validateGeneratedCopy(parseJsonContent(content));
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

  const usedModels = [];
  const failedModels = [];
  let copy = null;
  for (let index = 0; index < landingPageModels.length; index += 1) {
    const model = landingPageModels[index];
    const remaining = deadline - Date.now();
    if (remaining < 1000) {
      failedModels.push(...landingPageModels.slice(index));
      onProgress?.({
        index: landingPageModels.length,
        total: landingPageModels.length,
        model: null,
        status: "limited",
      });
      break;
    }

    const modelTimeout = 7000;
    onProgress?.({
      index: index + 1,
      total: landingPageModels.length,
      model,
      status: "running",
    });
    const userPrompt = copy
      ? `Améliore récursivement ce brouillon pour le rendre plus précis, fluide, utile et distinct des autres pages. Conserve les informations vraies, améliore les formulations et retourne le même schéma JSON. Mot-clé : ${keyword}. Localité : ${location}.\n\nBrouillon à retravailler :\n${JSON.stringify(copy)}`
      : `Crée une page de destination originale. Mot-clé : ${keyword}. Localité : ${location}. Le développeur travaille à distance depuis le Maroc, sans présumer d'une présence physique dans la ville.\n\nSujets déjà couverts sur le site (ne pas reprendre leurs formulations ni leur angle) : ${JSON.stringify(existingTopics)}\n\nRédige des conseils et éléments concrets liés à ce service et à cette localité, sans faits inventés.`;

    let succeeded = false;
    try {
      copy = await requestModel(
        model,
        [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        apiKey,
        Math.min(modelTimeout, remaining),
      );
      usedModels.push(model);
      succeeded = true;
    } catch (error) {
      failedModels.push(model);
      console.error("OpenRouter landing page model failed.", {
        model,
        error: error.message,
      });
    } finally {
      onProgress?.({
        index: index + 1,
        total: landingPageModels.length,
        model,
        status: succeeded ? "success" : "failed",
      });
    }
  }

  if (!copy) {
    throw new Error("Aucun modèle OpenRouter n’a pu générer un brouillon valide.");
  }
  return { copy, usedModels, failedModels };
}
