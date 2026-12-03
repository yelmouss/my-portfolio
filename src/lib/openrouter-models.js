// Modèles gratuits prioritaires puis modèles rapides payants en secours.
export const freeLandingPageModels = [
  "openrouter/free",
  "google/gemma-3-27b-it:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "mistralai/mistral-small-3.1-24b-instruct:free",
  "deepseek/deepseek-chat-v3-0324:free",
  "qwen/qwen3-32b:free",
  "qwen/qwen-2.5-72b-instruct:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "nvidia/llama-3.3-nemotron-super-49b-v1:free",
  "google/gemma-3-12b-it:free",
  "nousresearch/hermes-3-llama-3.1-405b:free",
];

export const paidLandingPageModels = [
  "google/gemini-2.0-flash-001",
  "openai/gpt-4o-mini",
  "mistralai/mistral-small-24b-instruct-2501",
  "deepseek/deepseek-chat",
  "meta-llama/llama-3.3-70b-instruct",
];

// Liste statique de secours utilisée si la découverte en ligne est indisponible.
export const landingPageModels = [...freeLandingPageModels, ...paidLandingPageModels];

const excludedFreeModels = new Set([
  "~recursive/flint-latest:free",
  "particle-ai/particle-1:free",
]);

function isValidLiveFreeTextModel(model) {
  if (!model || typeof model.id !== "string") return false;
  if (excludedFreeModels.has(model.id)) return false;
  if (!model.id.endsWith(":free")) return false;
  const outputs = model.architecture?.output_modalities;
  if (Array.isArray(outputs) && !outputs.includes("text")) return false;
  return Number(model.pricing?.prompt) === 0 && Number(model.pricing?.completion) === 0;
}

export async function getCandidateLandingPageModels(apiKey, timeoutMs = 4500) {
  let liveFreeIds = null;
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models", {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) {
      const payload = await response.json().catch(() => null);
      const list = Array.isArray(payload?.data) ? payload.data : [];
      liveFreeIds = list.filter(isValidLiveFreeTextModel).map((model) => model.id);
    }
  } catch {
    liveFreeIds = null;
  }

  const ordered = [];
  const seen = new Set();
  const add = (id) => {
    if (typeof id === "string" && id && !seen.has(id)) {
      seen.add(id);
      ordered.push(id);
    }
  };

  // Toujours tenter le routeur officiel gratuit en premier.
  add("openrouter/free");

  if (Array.isArray(liveFreeIds) && liveFreeIds.length > 0) {
    const liveSet = new Set(liveFreeIds);
    for (const id of freeLandingPageModels) {
      if (id === "openrouter/free" || liveSet.has(id)) add(id);
    }
    // Ajouter jusqu'à 10 autres modèles gratuits actifs découverts sur OpenRouter.
    let extraCount = 0;
    for (const id of liveFreeIds) {
      if (!seen.has(id)) {
        add(id);
        extraCount += 1;
        if (extraCount >= 10) break;
      }
    }
  } else {
    for (const id of freeLandingPageModels) add(id);
  }

  for (const id of paidLandingPageModels) add(id);
  return ordered;
}
