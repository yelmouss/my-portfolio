import Article from "@/models/Article";
import { connectToDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/require-admin";
import { validateArticleInput } from "@/lib/article-validation";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET() {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  await connectToDatabase();
  const articles = await Article.find({})
    .sort({ updatedAt: -1 })
    .select("slug locale title status updatedAt publishedAt")
    .lean();
  return json({ articles });
}

export async function POST(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const input = validateArticleInput(await request.json());
  if (input.error) return json({ error: input.error }, 400);

  await connectToDatabase();
  try {
    const article = await Article.create(input.article);
    return json({ article: { ...article.toObject(), _id: String(article._id) } }, 201);
  } catch (error) {
    if (error.code === 11000) return json({ error: "An article with this slug and language already exists." }, 409);
    console.error("Unable to create article.", error);
    return json({ error: "Unable to save the article." }, 500);
  }
}
