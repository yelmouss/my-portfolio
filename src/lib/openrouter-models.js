// Modèles payants prioritaires, suivis des modèles exclus puis des modèles gratuits.
export const freeLandingPageModels = [
  "openrouter/free",
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "recursive/flint-v1.1:free",
  "~recursive/flint-latest:free",
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
  "baidu/ernie-5.5-flash-preview:free",
  "liquid/lfm-3-1.7b:free",
];

export const paidLandingPageModels = [
  "google/gemini-2.5-flash-lite",
  "upstage/solar-mini-4-5",
  "deepseek/deepseek-v4.1-flash",
  "openai/gpt-4o-mini",
  "upstage/solar-pro-4-contributor",
  "inclusionai/ling-3.2-air",
  "minimax/minimax-m4",
  "amazon/ergo-1.0",
  "stepfun/step-5",
  "z-ai/glm-5.4",
  "~moonshotai/kimi-pro-latest",
  "~google/gemini-hydrogen-latest",
  "~google/gemini-neon-latest",
  "~google/gemini-carbon-latest",
  "deepseek/deepseek-chat",
  "mistralai/mistral-small-24b-instruct-2501",
  "meta-llama/llama-3.3-70b-instruct",
];

export const excludedLandingPageModels = [
  "scaledown/toolcall:free",
  "particle-ai/particle-1:free",
];

const excludedFreeModels = new Set(excludedLandingPageModels);

// Liste statique de secours utilisée si la découverte en ligne est indisponible.
export const landingPageModels = [
  ...paidLandingPageModels,
  ...excludedLandingPageModels,
  ...freeLandingPageModels,
];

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

  // 1. Modèles payants en premier
  for (const id of paidLandingPageModels) add(id);

  // 2. Modèles exclus ensuite
  for (const id of excludedLandingPageModels) add(id);

  // 3. Modèles gratuits à la fin
  add("openrouter/free");

  if (Array.isArray(liveFreeIds) && liveFreeIds.length > 0) {
    const liveSet = new Set(liveFreeIds);
    for (const id of freeLandingPageModels) {
      if (id === "openrouter/free" || liveSet.has(id)) add(id);
    }
    for (const id of liveFreeIds) {
      add(id);
    }
  } else {
    for (const id of freeLandingPageModels) add(id);
  }

  return ordered;
}
