const WORD_PATTERN = /[\p{L}\p{M}\p{N}]+(?:['’_-][\p{L}\p{M}\p{N}]+)*/gu;

export function countWords(value) {
  return (String(value || "").match(WORD_PATTERN) || []).length;
}

export function countArticleWords(article) {
  const text = (article.blocks || [])
    .filter((block) => block.kind === "heading" || block.kind === "paragraph")
    .map((block) => block.text)
    .join(" ");

  return countWords(text);
}
