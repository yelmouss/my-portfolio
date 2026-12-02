export function getCloudinaryConfig() {
  const value = process.env.CLOUDINARY_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    const cloudName = url.hostname;
    const apiKey = decodeURIComponent(url.username);
    const apiSecret = decodeURIComponent(url.password);

    if (url.protocol !== "cloudinary:" || !cloudName || !apiKey || !apiSecret) {
      return null;
    }

    return { cloudName, apiKey, apiSecret };
  } catch {
    return null;
  }
}

export function isAllowedArticleImage(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    if (url.hostname === "imagedelivery.net") return true;

    const cloudinary = getCloudinaryConfig();
    return (
      url.hostname === "res.cloudinary.com" &&
      Boolean(cloudinary) &&
      url.pathname.startsWith(`/${cloudinary.cloudName}/`)
    );
  } catch {
    return false;
  }
}
