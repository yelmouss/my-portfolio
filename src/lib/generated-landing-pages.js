import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";

import { routing } from "@/i18n/routing";
import GeneratedLandingPage from "@/models/GeneratedLandingPage";
import { connectToDatabase } from "@/lib/mongodb";
import { isValidHttpsUrl } from "@/lib/landing-page-links";

const legacyLandingPagePhotos = [
  {
    src: "/seo%20Photos/avec%20directrice%20WFM.jpg",
    alt: "Échange autour d’un projet numérique au Maroc",
  },
  {
    src: "/projects/letstalkjob.webp",
    alt: "Exemple de plateforme web conçue par Yelmouss",
  },
  {
    src: "/stack/react-native.png",
    alt: "Technologie utilisée pour des projets d’applications mobiles",
  },
];

const fallbackSeoPhotoFiles = [
  "avec directrice WFM.jpg",
  "Hackathon.jpg",
  "team.jpg",
  "Yassine ELMOUSS.jpg",
];

const fallbackStackFiles = [
  "bootstrap.jpg",
  "css.webp",
  "expo.webp",
  "express.png",
  "firebase.png",
  "html5.webp",
  "IMG_0161.jpg",
  "JavaScript.png",
  "JavaScript.svg",
  "laravel.webp",
  "LOGO.webp",
  "mongodb.svg",
  "mysql.jpg",
  "next.jpg",
  "nextjs-original-wordmark.svg",
  "PH.png",
  "php.png",
  "postgre.png",
  "react-native.png",
  "react.jpg",
  "react.svg",
  "Shopify_logo_2018.svg.webp",
  "tailwind.webp",
  "wfm-workforce-management.jpg",
  "WooCommerce_logo_(2015).svg.webp",
  "WordPress-logotype.png",
];

const seoPhotoAltLabels = {
  fr: {
    "avec directrice WFM.jpg": "Échange professionnel autour d’un projet numérique et WFM",
    "Hackathon.jpg": "Participation à un hackathon et conception logicielle",
    "team.jpg": "Atelier de travail et collaboration projet Yelmouss",
    "Yassine ELMOUSS.jpg": "Yassine EL MOUSS, développeur logiciel indépendant",
  },
  en: {
    "avec directrice WFM.jpg": "Professional discussion on a digital and WFM project",
    "Hackathon.jpg": "Hackathon participation and software engineering",
    "team.jpg": "Working session and project collaboration at Yelmouss",
    "Yassine ELMOUSS.jpg": "Yassine EL MOUSS, independent software developer",
  },
  it: {
    "avec directrice WFM.jpg": "Confronto professionale su un progetto digitale e WFM",
    "Hackathon.jpg": "Partecipazione a un hackathon e progettazione software",
    "team.jpg": "Sessione di lavoro e collaborazione su progetto Yelmouss",
    "Yassine ELMOUSS.jpg": "Yassine EL MOUSS, sviluppatore software indipendente",
  },
};

const stackAltLabels = {
  fr: {
    "bootstrap.jpg": "Bootstrap — interface web responsive",
    "css.webp": "CSS3 — design et mise en page moderne",
    "expo.webp": "Expo — applications mobiles iOS et Android",
    "express.png": "Express.js — API backend Node.js",
    "firebase.png": "Firebase — authentification et base temps réel",
    "html5.webp": "HTML5 — structure sémantique et accessibilité",
    "IMG_0161.jpg": "Environnement de développement Yelmouss",
    "JavaScript.png": "JavaScript — logique applicative et web",
    "JavaScript.svg": "JavaScript — développement web moderne",
    "laravel.webp": "Laravel — backend PHP structuré",
    "LOGO.webp": "Yelmouss — développement logiciel sur mesure",
    "mongodb.svg": "MongoDB — base de données documentaire",
    "mysql.jpg": "MySQL — base de données relationnelle",
    "next.jpg": "Next.js — applications web performantes et SEO",
    "nextjs-original-wordmark.svg": "Next.js — framework React full-stack",
    "PH.png": "Développement applicatif et intégration web",
    "php.png": "PHP — services web et plateformes métier",
    "postgre.png": "PostgreSQL — base de données robuste",
    "react-native.png": "React Native — applications mobiles multiplateformes",
    "react.jpg": "React — interfaces web réactives",
    "react.svg": "React — architecture composants",
    "Shopify_logo_2018.svg.webp": "Shopify — boutique e-commerce et intégrations",
    "tailwind.webp": "Tailwind CSS — design system sur mesure",
    "wfm-workforce-management.jpg": "WFM — outils de Workforce Management",
    "WooCommerce_logo_(2015).svg.webp": "WooCommerce — vente en ligne sur mesure",
    "WordPress-logotype.png": "WordPress — site éditorial et vitrine",
  },
  en: {
    "bootstrap.jpg": "Bootstrap — responsive web interface",
    "css.webp": "CSS3 — modern styling and layout",
    "expo.webp": "Expo — iOS and Android mobile apps",
    "express.png": "Express.js — Node.js backend API",
    "firebase.png": "Firebase — authentication and real-time database",
    "html5.webp": "HTML5 — semantic structure and accessibility",
    "IMG_0161.jpg": "Yelmouss software development environment",
    "JavaScript.png": "JavaScript — web and application logic",
    "JavaScript.svg": "JavaScript — modern web development",
    "laravel.webp": "Laravel — structured PHP backend",
    "LOGO.webp": "Yelmouss — custom software development",
    "mongodb.svg": "MongoDB — document database",
    "mysql.jpg": "MySQL — relational database",
    "next.jpg": "Next.js — high-performance SEO web applications",
    "nextjs-original-wordmark.svg": "Next.js — full-stack React framework",
    "PH.png": "Application development and web integration",
    "php.png": "PHP — web services and business platforms",
    "postgre.png": "PostgreSQL — robust relational database",
    "react-native.png": "React Native — cross-platform mobile apps",
    "react.jpg": "React — reactive web interfaces",
    "react.svg": "React — component architecture",
    "Shopify_logo_2018.svg.webp": "Shopify — e-commerce store and integrations",
    "tailwind.webp": "Tailwind CSS — custom design system",
    "wfm-workforce-management.jpg": "WFM — Workforce Management tools",
    "WooCommerce_logo_(2015).svg.webp": "WooCommerce — custom online store",
    "WordPress-logotype.png": "WordPress — editorial and showcase site",
  },
  it: {
    "bootstrap.jpg": "Bootstrap — interfaccia web responsive",
    "css.webp": "CSS3 — design e layout moderni",
    "expo.webp": "Expo — applicazioni mobile iOS e Android",
    "express.png": "Express.js — API backend Node.js",
    "firebase.png": "Firebase — autenticazione e database in tempo reale",
    "html5.webp": "HTML5 — struttura semantica e accessibilità",
    "IMG_0161.jpg": "Ambiente di sviluppo software Yelmouss",
    "JavaScript.png": "JavaScript — logica web e applicativa",
    "JavaScript.svg": "JavaScript — sviluppo web moderno",
    "laravel.webp": "Laravel — backend PHP strutturato",
    "LOGO.webp": "Yelmouss — sviluppo software su misura",
    "mongodb.svg": "MongoDB — database documentale",
    "mysql.jpg": "MySQL — database relazionale",
    "next.jpg": "Next.js — applicazioni web veloci e SEO",
    "nextjs-original-wordmark.svg": "Next.js — framework React full-stack",
    "PH.png": "Sviluppo applicativo e integrazione web",
    "php.png": "PHP — servizi web e piattaforme aziendali",
    "postgre.png": "PostgreSQL — database relazionale robusto",
    "react-native.png": "React Native — app mobile multipiattaforma",
    "react.jpg": "React — interfacce web reattive",
    "react.svg": "React — architettura a componenti",
    "Shopify_logo_2018.svg.webp": "Shopify — negozio e-commerce e integrazioni",
    "tailwind.webp": "Tailwind CSS — design system su misura",
    "wfm-workforce-management.jpg": "WFM — strumenti di Workforce Management",
    "WooCommerce_logo_(2015).svg.webp": "WooCommerce — vendita online su misura",
    "WordPress-logotype.png": "WordPress — sito editoriale e vetrina",
  },
};

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"]);

const PHOTO_FOLDERS = [
  {
    id: "seo Photos",
    dirName: "seo Photos",
    label: "seo Photos",
    fallbackFiles: fallbackSeoPhotoFiles,
  },
  {
    id: "stack",
    dirName: "stack",
    label: "stack",
    fallbackFiles: fallbackStackFiles,
  },
];

let indexSyncPromise = null;

export async function ensureLandingPageIndexes() {
  if (!process.env.MONGODB_URI) return;
  if (!indexSyncPromise) {
    indexSyncPromise = (async () => {
      await connectToDatabase();
      const indexes = await GeneratedLandingPage.collection.indexes().catch(() => []);
      const legacySlugIndex = indexes.find(
        (index) =>
          index.unique &&
          index.key &&
          Object.keys(index.key).length === 1 &&
          index.key.slug === 1,
      );
      if (legacySlugIndex) {
        await GeneratedLandingPage.collection.dropIndex(legacySlugIndex.name);
      }
      await GeneratedLandingPage.createIndexes();
    })().catch((error) => {
      indexSyncPromise = null;
      throw error;
    });
  }
  return indexSyncPromise;
}

function resolveLocale(locale) {
  return routing.locales.includes(locale) ? locale : routing.defaultLocale;
}

function readImageEntriesRecursive(rootDir, currentDir = rootDir, prefix = "") {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...readImageEntriesRecursive(rootDir, fullPath, relativePath));
    } else if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) {
      results.push(relativePath);
    }
  }
  return results;
}

function getFolderFilenames(dirName, fallbackFiles) {
  try {
    const dirPath = path.join(process.cwd(), "public", dirName);
    const files = readImageEntriesRecursive(dirPath);
    return files.sort((first, second) => first.localeCompare(second, "fr", { sensitivity: "base" }));
  } catch {
    // Fallback statique si le dossier n'est pas lisible au runtime
  }
  return [...fallbackFiles];
}

function toPublicImageSrc(dirName, relativePath) {
  const segments = [dirName, ...relativePath.split("/")];
  return `/${segments.map((segment) => encodeURIComponent(segment)).join("/")}`;
}

export function buildPhotoAlt(folder, relativePath, location = "", locale = "fr") {
  const safeLocale = resolveLocale(locale);
  const filename = path.posix.basename(relativePath);
  const baseName = path.posix
    .basename(filename, path.posix.extname(filename))
    .replace(/[-_]+/g, " ")
    .trim();
  const customMap =
    folder === "seo Photos"
      ? seoPhotoAltLabels[safeLocale] || seoPhotoAltLabels.fr
      : stackAltLabels[safeLocale] || stackAltLabels.fr;
  const fallbackLabel =
    safeLocale === "en"
      ? folder === "seo Photos"
        ? `Project photo — ${baseName}`
        : `${baseName} technology`
      : safeLocale === "it"
        ? folder === "seo Photos"
          ? `Foto progetto — ${baseName}`
          : `Tecnologia ${baseName}`
        : folder === "seo Photos"
          ? `Photo projet — ${baseName}`
          : `Technologie ${baseName}`;
  const baseLabel = customMap[relativePath] || customMap[filename] || fallbackLabel;
  const full = location ? `${baseLabel} — ${location}` : baseLabel;
  return full.slice(0, 180).trim();
}

export function getAvailableLandingPagePhotos(locale = "fr") {
  const safeLocale = resolveLocale(locale);
  return PHOTO_FOLDERS.flatMap((folderConfig) =>
    getFolderFilenames(folderConfig.dirName, folderConfig.fallbackFiles).map((relativePath) => ({
      src: toPublicImageSrc(folderConfig.dirName, relativePath),
      folder: folderConfig.id,
      folderLabel: folderConfig.label,
      filename: relativePath,
      defaultAlt: buildPhotoAlt(folderConfig.id, relativePath, "", safeLocale),
    })),
  );
}

function shuffleItems(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function pickLandingPagePhotos({
  location = "Maroc",
  count = 3,
  preferredSources = [],
  locale = "fr",
} = {}) {
  const safeLocale = resolveLocale(locale);
  const available = getAvailableLandingPagePhotos(safeLocale);
  const allowedMap = new Map();
  for (const item of available) {
    allowedMap.set(item.src, item);
    try {
      allowedMap.set(decodeURIComponent(item.src), item);
    } catch {
      // Ignore malformed URI sequences
    }
  }

  const slots = new Array(count).fill(null);
  const usedSrcs = new Set();

  if (Array.isArray(preferredSources)) {
    for (let index = 0; index < Math.min(count, preferredSources.length); index += 1) {
      const candidate = preferredSources[index];
      const rawSrc = typeof candidate === "string" ? candidate.trim() : candidate?.src?.trim?.();
      if (!rawSrc) continue;
      const matched = allowedMap.get(rawSrc);
      if (matched) {
        const customAlt =
          typeof candidate === "object" && typeof candidate?.alt === "string"
            ? candidate.alt.trim()
            : "";
        slots[index] = {
          src: matched.src,
          alt:
            customAlt.length >= 5
              ? customAlt.slice(0, 180)
              : buildPhotoAlt(matched.folder, matched.filename, location, safeLocale),
        };
        usedSrcs.add(matched.src);
      }
    }
  }

  const remainingSeo = shuffleItems(
    available.filter((item) => item.folder === "seo Photos" && !usedSrcs.has(item.src)),
  );
  const remainingStack = shuffleItems(
    available.filter((item) => item.folder === "stack" && !usedSrcs.has(item.src)),
  );
  const remainingAll = shuffleItems(available.filter((item) => !usedSrcs.has(item.src)));

  // Priorise un mélange seo Photos + stack quand les emplacements sont automatiques
  const orderedPool = [];
  if (remainingSeo.length > 0 && !slots.some(Boolean)) {
    orderedPool.push(remainingSeo.shift());
  }
  for (const item of [...remainingStack, ...remainingSeo, ...remainingAll]) {
    if (!orderedPool.some((existing) => existing.src === item.src)) {
      orderedPool.push(item);
    }
  }

  let poolIndex = 0;
  for (let index = 0; index < count; index += 1) {
    if (slots[index]) continue;
    const picked = orderedPool[poolIndex] || available[index % Math.max(1, available.length)];
    poolIndex += 1;
    if (picked) {
      slots[index] = {
        src: picked.src,
        alt: buildPhotoAlt(picked.folder, picked.filename, location, safeLocale),
      };
      usedSrcs.add(picked.src);
    }
  }

  return slots.filter(Boolean);
}

export function getRandomStackPhotos(location = "Maroc", count = 3, locale = "fr") {
  return pickLandingPagePhotos({ location, count, locale });
}

export const landingPagePhotos = legacyLandingPagePhotos;

export const LANDING_PAGE_TYPES = ["service", "role", "article"];

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const legacyPhotoSources = new Set(legacyLandingPagePhotos.map(({ src }) => src));

export function getAllowedPhotoSourceMap() {
  const sourceMap = new Map();
  for (const src of legacyPhotoSources) {
    sourceMap.set(src, src);
  }
  for (const item of getAvailableLandingPagePhotos()) {
    sourceMap.set(item.src, item.src);
    try {
      sourceMap.set(decodeURIComponent(item.src), item.src);
    } catch {
      // Ignore malformed URI sequences
    }
  }
  return sourceMap;
}

function isText(value, minLength, maxLength) {
  return typeof value === "string" && value.trim().length >= minLength && value.trim().length <= maxLength;
}

export function validateLandingPageInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Les données de la page sont invalides." };
  }

  const locale =
    input.locale === undefined || input.locale === null || input.locale === ""
      ? routing.defaultLocale
      : typeof input.locale === "string"
        ? input.locale.trim().toLowerCase()
        : "";
  if (!routing.locales.includes(locale)) {
    return { error: "La langue de la page doit être fr, en ou it." };
  }

  const pageType =
    input.pageType === undefined || input.pageType === null || input.pageType === ""
      ? "service"
      : typeof input.pageType === "string"
        ? input.pageType.trim().toLowerCase()
        : "";
  if (!LANDING_PAGE_TYPES.includes(pageType)) {
    return { error: "Le type de page doit être service, role ou article." };
  }

  const locationValue = typeof input.location === "string" ? input.location.trim() : "";
  if (pageType === "article") {
    if (typeof (input.location ?? "") !== "string" || locationValue.length > 100) {
      return { error: "Le champ « location » dépasse la longueur autorisée." };
    }
  } else if (!isText(locationValue, 2, 100)) {
    return { error: "Le champ « location » est obligatoire ou dépasse la longueur autorisée." };
  }

  const fields = [
    ["slug", 1, 160],
    ["keyword", 2, 120],
    ["title", 10, 180],
    ["description", 40, 320],
    ["heading", 8, 180],
    ["intro", 60, 1200],
  ];
  for (const [field, minLength, maxLength] of fields) {
    if (!isText(input[field], minLength, maxLength)) {
      return { error: `Le champ « ${field} » est obligatoire ou dépasse la longueur autorisée.` };
    }
  }
  if (!slugPattern.test(input.slug)) {
    return { error: "Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets." };
  }

  if (!Array.isArray(input.sections) || input.sections.length < 2 || input.sections.length > 6) {
    return { error: "La page doit contenir entre 2 et 6 sections." };
  }
  const sections = [];
  for (const section of input.sections) {
    if (
      !section ||
      !isText(section.title, 4, 180) ||
      !Array.isArray(section.paragraphs) ||
      section.paragraphs.length < 1 ||
      section.paragraphs.length > 4 ||
      section.paragraphs.some((paragraph) => !isText(paragraph, 30, 2000))
    ) {
      return { error: "Chaque section doit avoir un titre et entre 1 et 4 paragraphes valides." };
    }
    sections.push({
      title: section.title.trim(),
      paragraphs: section.paragraphs.map((paragraph) => paragraph.trim()),
    });
  }

  if (!Array.isArray(input.faqs) || input.faqs.length < 3 || input.faqs.length > 8) {
    return { error: "La page doit contenir entre 3 et 8 questions fréquentes." };
  }
  const faqs = [];
  for (const faq of input.faqs) {
    if (!faq || !isText(faq.question, 8, 240) || !isText(faq.answer, 20, 1200)) {
      return { error: "Chaque question fréquente doit avoir une question et une réponse valides." };
    }
    faqs.push({ question: faq.question.trim(), answer: faq.answer.trim() });
  }

  if (!Array.isArray(input.photos) || input.photos.length !== 3) {
    return { error: "La page doit conserver trois photos." };
  }
  const allowedPhotoSources = getAllowedPhotoSourceMap();
  const photos = [];
  for (const photo of input.photos) {
    const rawSrc = typeof photo?.src === "string" ? photo.src.trim() : "";
    const canonicalSrc = allowedPhotoSources.get(rawSrc);
    if (!photo || !canonicalSrc || !isText(photo.alt, 5, 180)) {
      return { error: "Une photo ou son texte alternatif est invalide." };
    }
    photos.push({ src: canonicalSrc, alt: photo.alt.trim() });
  }

  if (!["draft", "published"].includes(input.status || "draft")) {
    return { error: "Le statut de publication est invalide." };
  }

  let highlights = [];
  if (input.highlights !== undefined) {
    if (!Array.isArray(input.highlights) || input.highlights.length > 6) {
      return { error: "Les points clés doivent contenir au maximum 6 éléments." };
    }
    for (const item of input.highlights) {
      if (!isText(item, 8, 240)) {
        return { error: "Chaque point clé doit contenir entre 8 et 240 caractères." };
      }
      highlights.push(item.trim());
    }
  }

  let resources = [];
  if (input.resources !== undefined) {
    if (!Array.isArray(input.resources) || input.resources.length > 8) {
      return { error: "Les ressources doivent contenir au maximum 8 liens." };
    }
    for (const resource of input.resources) {
      if (
        !resource ||
        !isText(resource.title, 4, 180) ||
        !isValidHttpsUrl(resource.url) ||
        (resource.description !== undefined &&
          resource.description !== "" &&
          !isText(resource.description, 4, 320))
      ) {
        return { error: "Chaque ressource doit avoir un titre et une URL HTTPS valide." };
      }
      resources.push({
        title: resource.title.trim(),
        url: resource.url.trim(),
        description: typeof resource.description === "string" ? resource.description.trim() : "",
      });
    }
  }

  return {
    page: {
      slug: input.slug.trim().toLowerCase(),
      locale,
      pageType,
      keyword: input.keyword.trim(),
      location: locationValue,
      title: input.title.trim(),
      description: input.description.trim(),
      heading: input.heading.trim(),
      intro: input.intro.trim(),
      highlights,
      sections,
      faqs,
      photos,
      resources,
      status: input.status || "draft",
    },
  };
}

function serializePage(page) {
  return {
    ...page,
    locale: page.locale || "fr",
    pageType: page.pageType || "service",
    location: page.location || "",
    _id: String(page._id),
  };
}

export function revalidateLandingPageRoutes(slug, targetLocales = routing.locales) {
  for (const locale of routing.locales) {
    revalidatePath(`/${locale}/plan-du-site`);
  }
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  if (slug) {
    const localesToRevalidate = Array.isArray(targetLocales) && targetLocales.length > 0
      ? [...new Set(targetLocales)]
      : routing.locales;
    for (const locale of localesToRevalidate) {
      revalidatePath(`/${locale}/article/${slug}`);
      revalidatePath(`/${locale}/lp/${slug}`);
    }
  }
}

export async function getPublishedLandingPages(locale = null) {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  const filter = locale && routing.locales.includes(locale)
    ? { locale, status: "published" }
    : { locale: { $in: routing.locales }, status: "published" };
  const pages = await GeneratedLandingPage.find(filter)
    .sort({ publishedAt: -1, updatedAt: -1 })
    .lean();
  return pages.map(serializePage);
}

export async function getPublishedLandingPage(slug, locale = "fr") {
  if (!process.env.MONGODB_URI || !routing.locales.includes(locale)) return null;
  await connectToDatabase();
  const page = await GeneratedLandingPage.findOne({
    slug,
    locale,
    status: "published",
  }).lean();
  return page ? serializePage(page) : null;
}

export async function getPublishedLandingPageLocales(slug) {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  const locales = await GeneratedLandingPage.distinct("locale", {
    slug,
    status: "published",
    locale: { $in: routing.locales },
  });
  return routing.locales.filter((locale) => locales.includes(locale));
}

export async function getRelatedLandingPages(currentSlug, locale = "fr", limit = 4) {
  if (!process.env.MONGODB_URI || !routing.locales.includes(locale)) return [];
  await connectToDatabase();
  const pages = await GeneratedLandingPage.find({
    locale,
    status: "published",
    slug: { $ne: currentSlug },
  })
    .sort({ publishedAt: -1, updatedAt: -1 })
    .limit(limit)
    .select("slug locale pageType title keyword location")
    .lean();
  return pages.map(serializePage);
}

export function landingPageCopySimilarity(first, second) {
  const toShingles = (page) => {
    const text = [
      page.heading,
      page.intro,
      ...(page.sections || []).flatMap((section) => [section.title, ...section.paragraphs]),
      ...(page.faqs || []).flatMap((faq) =>
        Array.isArray(faq) ? faq : [faq.question, faq.answer],
      ),
    ]
      .join(" ")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    const words = text.split(/\s+/).filter(Boolean);
    const shingles = new Set();
    for (let index = 0; index <= words.length - 6; index += 1) {
      shingles.add(words.slice(index, index + 6).join(" "));
    }
    return { words, shingles };
  };

  const firstText = toShingles(first);
  const secondText = toShingles(second);
  if (firstText.words.length < 80 || secondText.words.length < 80) return 0;

  let shared = 0;
  for (const shingle of firstText.shingles) {
    if (secondText.shingles.has(shingle)) shared += 1;
  }
  return shared / Math.min(firstText.shingles.size, secondText.shingles.size);
}
