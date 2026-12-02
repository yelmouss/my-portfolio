import Article from "@/models/Article";
import { connectToDatabase } from "@/lib/mongodb";

function serializeArticle(article) {
  return { ...article, _id: String(article._id) };
}

export async function getPublishedArticles(locale) {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  const articles = await Article.find({ locale, status: "published" })
    .sort({ publishedAt: -1 })
    .lean();
  return articles.map(serializeArticle);
}

export async function getPublishedArticle(slug, locale) {
  if (!process.env.MONGODB_URI) return null;
  await connectToDatabase();
  const article = await Article.findOne({ slug, locale, status: "published" }).lean();
  return article ? serializeArticle(article) : null;
}

export async function getPublishedArticleLocales(slug) {
  if (!process.env.MONGODB_URI) return [];
  await connectToDatabase();
  return Article.distinct("locale", { slug, status: "published" });
}
