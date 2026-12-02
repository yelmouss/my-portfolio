const locales = new Set(["fr", "en", "ar"]);
const imageHost = "imagedelivery.net";

function isCloudflareImage(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === imageHost;
  } catch {
    return false;
  }
}

export function validateArticleInput(input) {
  if (!input || typeof input !== "object") return { error: "Article data is required." };

  const article = {
    slug: typeof input.slug === "string" ? input.slug.trim().toLowerCase() : "",
    locale: input.locale,
    title: typeof input.title === "string" ? input.title.trim() : "",
    description: typeof input.description === "string" ? input.description.trim() : "",
    category: typeof input.category === "string" ? input.category.trim() : "",
    coverImage: typeof input.coverImage === "string" ? input.coverImage.trim() : "",
    status: input.status,
    blocks: input.blocks,
  };

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) || article.slug.length > 120) {
    return { error: "Slug must contain lowercase letters, numbers and hyphens." };
  }
  if (!locales.has(article.locale)) return { error: "Unsupported locale." };
  if (!article.title || article.title.length > 180) return { error: "Title is required (180 characters max)." };
  if (!article.description || article.description.length > 320) {
    return { error: "Description is required (320 characters max)." };
  }
  if (!article.category || article.category.length > 80) {
    return { error: "Category is required (80 characters max)." };
  }
  if (article.coverImage && !isCloudflareImage(article.coverImage)) {
    return { error: "Cover image must be hosted by Cloudflare Images." };
  }
  if (!["draft", "published"].includes(article.status)) return { error: "Invalid article status." };
  if (!Array.isArray(article.blocks) || article.blocks.length === 0 || article.blocks.length > 80) {
    return { error: "Add between 1 and 80 content blocks." };
  }

  article.blocks = [];
  for (const block of input.blocks) {
    if (!block || !["heading", "paragraph", "image"].includes(block.kind)) {
      return { error: "An article block has an unsupported type." };
    }

    if (block.kind === "image") {
      const image = {
        kind: "image",
        src: typeof block.src === "string" ? block.src.trim() : "",
        alt: typeof block.alt === "string" ? block.alt.trim() : "",
        caption: typeof block.caption === "string" ? block.caption.trim() : "",
      };
      if (!isCloudflareImage(image.src) || !image.alt || image.alt.length > 200 || image.caption.length > 300) {
        return { error: "Each image needs a Cloudflare URL and alt text." };
      }
      article.blocks.push(image);
      continue;
    }

    const text = typeof block.text === "string" ? block.text.trim() : "";
    if (!text || text.length > 12000) return { error: "Block text is required (12,000 characters max)." };
    if (block.kind === "heading") {
      if (![2, 3].includes(Number(block.level))) return { error: "Headings must use level 2 or 3." };
      article.blocks.push({ kind: "heading", text, level: Number(block.level) });
    } else {
      article.blocks.push({ kind: "paragraph", text });
    }
  }

  article.publishedAt =
    article.status === "published" ? input.publishedAt || new Date() : null;
  return { article };
}
