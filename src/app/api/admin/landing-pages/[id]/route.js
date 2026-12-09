import mongoose from "mongoose";

import GeneratedLandingPage from "@/models/GeneratedLandingPage";
import { connectToDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/require-admin";
import {
  ensureLandingPageIndexes,
  revalidateLandingPageRoutes,
  validateLandingPageInput,
} from "@/lib/generated-landing-pages";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function PATCH(request, { params }) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) return json({ error: "Invalid landing page id." }, 400);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Le corps de la requête doit être un JSON valide." }, 400);
  }
  const input = validateLandingPageInput(body);
  if (input.error) return json({ error: input.error }, 400);

  await connectToDatabase();
  await ensureLandingPageIndexes();
  try {
    const currentPage = await GeneratedLandingPage.findById(id);
    if (!currentPage) return json({ error: "Landing page not found." }, 404);
    if (currentPage.slug !== input.page.slug) {
      return json({ error: "Le slug d’une page enregistrée ne peut pas être modifié." }, 400);
    }

    const publishedAt =
      input.page.status === "published"
        ? currentPage.publishedAt || new Date()
        : null;
    const page = await GeneratedLandingPage.findByIdAndUpdate(
      id,
      { $set: { ...input.page, publishedAt } },
      { new: true, runValidators: true },
    ).lean();
    revalidateLandingPageRoutes(page.slug, [currentPage.locale || "fr", page.locale || "fr"]);
    return json({ page: { ...page, locale: page.locale || "fr", _id: String(page._id) } });
  } catch (error) {
    if (error.code === 11000) {
      return json({ error: "Une page utilise déjà ce slug pour cette langue." }, 409);
    }
    console.error("Unable to update landing page.", error);
    return json({ error: "Impossible d’enregistrer la page." }, 500);
  }
}

export async function DELETE(_request, { params }) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) return json({ error: "Invalid landing page id." }, 400);
  await connectToDatabase();
  const page = await GeneratedLandingPage.findByIdAndDelete(id);
  if (!page) return json({ error: "Landing page not found." }, 404);
  revalidateLandingPageRoutes(page.slug, [page.locale || "fr"]);
  return json({ deleted: true });
}
