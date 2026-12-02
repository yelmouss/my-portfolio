import mongoose from "mongoose";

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

export async function GET(_request, { params }) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) return json({ error: "Invalid article id." }, 400);
  await connectToDatabase();
  const article = await Article.findById(id).lean();
  if (!article) return json({ error: "Article not found." }, 404);
  return json({ article: { ...article, _id: String(article._id) } });
}

export async function PATCH(request, { params }) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) return json({ error: "Invalid article id." }, 400);
  const input = validateArticleInput(await request.json());
  if (input.error) return json({ error: input.error }, 400);

  await connectToDatabase();
  try {
    const article = await Article.findByIdAndUpdate(
      id,
      { $set: input.article },
      { new: true, runValidators: true },
    ).lean();
    if (!article) return json({ error: "Article not found." }, 404);
    return json({ article: { ...article, _id: String(article._id) } });
  } catch (error) {
    if (error.code === 11000) return json({ error: "An article with this slug and language already exists." }, 409);
    console.error("Unable to update article.", error);
    return json({ error: "Unable to save the article." }, 500);
  }
}

export async function DELETE(_request, { params }) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) return json({ error: "Invalid article id." }, 400);

  await connectToDatabase();
  const article = await Article.findByIdAndDelete(id);
  if (!article) return json({ error: "Article not found." }, 404);
  return json({ deleted: true });
}
