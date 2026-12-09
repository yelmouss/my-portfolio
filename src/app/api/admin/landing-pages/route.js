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

export async function GET() {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

  await connectToDatabase();
  const pages = await GeneratedLandingPage.find({})
    .sort({ updatedAt: -1 })
    .lean();
  return json({
    pages: pages.map((page) => ({
      ...page,
      locale: page.locale || "fr",
      pageType: page.pageType || "service",
      location: page.location || "",
      _id: String(page._id),
    })),
  });
}

export async function POST(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);
  if (!process.env.MONGODB_URI) return json({ error: "MONGODB_URI is not configured." }, 503);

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
    const page = await GeneratedLandingPage.create({
      ...input.page,
      publishedAt: input.page.status === "published" ? new Date() : null,
    });
    revalidateLandingPageRoutes(page.slug, [page.locale]);
    return json({ page: { ...page.toObject(), _id: String(page._id) } }, 201);
  } catch (error) {
    if (error.code === 11000) return json({ error: "Une page utilise déjà ce slug pour cette langue." }, 409);
    console.error("Unable to create landing page.", error);
    return json({ error: "Impossible d’enregistrer la page." }, 500);
  }
}
