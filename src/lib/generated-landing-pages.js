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
  "tailwind.webp",
];

const stackAltLabels = {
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
  "tailwind.webp": "Tailwind CSS — design system sur mesure",
};

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"]);

function getStackFilenames() {
  try {
    const stackDir = path.join(process.cwd(), "public", "stack");
    const files = fs
      .readdirSync(stackDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name);
    if (files.length >= 3) return files;
  } catch {
    // Fallback statique si le dossier n'est pas lisible au runtime
  }
  return fallbackStackFiles;
}

export function getRandomStackPhotos(location = "Maroc", count = 3) {
  const files = [...getStackFilenames()];
  for (let index = files.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [files[index], files[swapIndex]] = [files[swapIndex], files[index]];
  }
  return files.slice(0, count).map((filename) => {
    const baseName = path.basename(filename, path.extname(filename)).replace(/[-_]+/g, " ");
    const label = stackAltLabels[filename] || `Technologie ${baseName}`;
    return {
      src: `/stack/${filename}`,
      alt: `${label} — ${location}`,
    };
  });
}

export const landingPagePhotos = legacyLandingPagePhotos;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const legacyPhotoSources = new Set(legacyLandingPagePhotos.map(({ src }) => src));

function getAllowedPhotoSources() {
  return new Set([
    ...legacyPhotoSources,
    ...getStackFilenames().map((filename) => `/stack/${filename}`),
  ]);
}

function isText(value, minLength, maxLength) {
  return typeof value === "string" && value.trim().length >= minLength && value.trim().length <= maxLength;
}

export function validateLandingPageInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Les données de la page sont invalides." };
  }

  const fields = [
    ["slug", 1, 160],
    ["keyword", 2, 120],
    ["location", 2, 100],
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
  const allowedPhotoSources = getAllowedPhotoSources();
  const photos = [];
  for (const photo of input.photos) {
    if (
      !photo ||
      !allowedPhotoSources.has(photo.src) ||
      !isText(photo.alt, 5, 180)
    ) {
      return { error: "Une photo ou son texte alternatif est invalide." };
    }
    photos.push({ src: photo.src, alt: photo.alt.trim() });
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
      locale: "fr",
      keyword: input.keyword.trim(),
      location: input.location.trim(),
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
  return { ...page, _id: String(page._id) };
}

export function revalidateLandingPageRoutes(slug) {
  for (const locale of routing.locales) {
    revalidatePath(`/${locale}/plan-du-site`);
  }
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/fr/article/${slug}`);
    revalidatePath(`/fr/lp/${slug}`);
  }
}

export async function getPublishedLandingPages() {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  const pages = await GeneratedLandingPage.find({ locale: "fr", status: "published" })
    .sort({ publishedAt: -1, updatedAt: -1 })
    .lean();
  return pages.map(serializePage);
}

export async function getPublishedLandingPage(slug) {
  if (!process.env.MONGODB_URI) return null;
  await connectToDatabase();
  const page = await GeneratedLandingPage.findOne({
    slug,
    locale: "fr",
    status: "published",
  }).lean();
  return page ? serializePage(page) : null;
}

export async function getRelatedLandingPages(currentSlug, limit = 4) {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  const pages = await GeneratedLandingPage.find({
    locale: "fr",
    status: "published",
    slug: { $ne: currentSlug },
  })
    .sort({ publishedAt: -1, updatedAt: -1 })
    .limit(limit)
    .select("slug title keyword location")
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
