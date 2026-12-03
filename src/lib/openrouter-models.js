const maxLandingPageModels = 5;
const modelsWithoutOutput = new Set([
  "~recursive/flint-latest:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "baidu/ernie-5.5-flash-preview:free",
  "particle-ai/particle-1:free",
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
]);

export async function getFreeLandingPageModels(apiKey, timeoutMs) {
  const response = await fetch("https://openrouter.ai/api/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    throw new Error(`OpenRouter a répondu avec le statut ${response.status} en listant les modèles.`);
  }

  const result = await response.json();
  const models = Array.isArray(result?.data) ? result.data : [];
  return models
    .filter((model) =>
      typeof model.id === "string" &&
      model.id.endsWith(":free") &&
      !modelsWithoutOutput.has(model.id) &&
      model.architecture?.output_modalities?.includes("text") &&
      Number(model.pricing?.prompt) === 0 &&
      Number(model.pricing?.completion) === 0,
    )
    .slice(0, maxLandingPageModels)
    .map((model) => model.id);
}
