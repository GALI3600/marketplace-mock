const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function getImageUrl(url: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${API_URL}${url}`;
}
