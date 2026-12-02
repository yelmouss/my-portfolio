import { getAdminSession } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_IMAGES_API_TOKEN;
  if (!accountId || !apiToken) {
    return json({ error: "Cloudflare Images is not configured." }, 503);
  }

  const form = await request.formData();
  const file = form.get("file");
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
  if (!(file instanceof File) || !allowedTypes.has(file.type)) {
    return json({ error: "Choose a JPEG, PNG, WebP or AVIF image." }, 400);
  }
  if (file.size === 0 || file.size > 10 * 1024 * 1024) {
    return json({ error: "Image size must be between 1 byte and 10 MB." }, 400);
  }

  const upload = new FormData();
  upload.set("file", file, file.name);
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/images/v1`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${apiToken}` },
      body: upload,
      signal: AbortSignal.timeout(20000),
    },
  );
  const result = await response.json();
  if (!response.ok || !result.success || !result.result?.variants?.length) {
    console.error("Cloudflare Images upload failed.", {
      status: response.status,
      errors: result.errors,
    });
    return json({ error: "Cloudflare could not upload this image." }, 502);
  }

  return json({ id: result.result.id, url: result.result.variants[0] }, 201);
}
