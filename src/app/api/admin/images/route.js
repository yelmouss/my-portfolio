import { createHash } from "node:crypto";

import { getAdminSession } from "@/lib/require-admin";
import { getCloudinaryConfig } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request) {
  if (!(await getAdminSession())) return json({ error: "Unauthorized." }, 401);

  const cloudinary = getCloudinaryConfig();
  if (!cloudinary) return json({ error: "Cloudinary is not configured." }, 503);

  const form = await request.formData();
  const file = form.get("file");
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
  if (!(file instanceof File) || !allowedTypes.has(file.type)) {
    return json({ error: "Choose a JPEG, PNG, WebP or AVIF image." }, 400);
  }
  if (file.size === 0 || file.size > 10 * 1024 * 1024) {
    return json({ error: "Image size must be between 1 byte and 10 MB." }, 400);
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = createHash("sha1")
    .update(`timestamp=${timestamp}${cloudinary.apiSecret}`)
    .digest("hex");
  const upload = new FormData();
  upload.set("file", file, file.name);
  upload.set("timestamp", timestamp);
  upload.set("api_key", cloudinary.apiKey);
  upload.set("signature", signature);
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudinary.cloudName)}/image/upload`,
    {
      method: "POST",
      body: upload,
      signal: AbortSignal.timeout(20000),
    },
  );
  const result = await response.json();
  if (!response.ok || !result.public_id || !result.secure_url) {
    console.error("Cloudinary image upload failed.", {
      status: response.status,
      message: result.error?.message,
    });
    return json({ error: "Cloudinary could not upload this image." }, 502);
  }

  return json({ id: result.public_id, url: result.secure_url }, 201);
}
