type LoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

const zone = process.env.NEXT_PUBLIC_CF_IMAGE_HOST?.replace(/\/$/, "") || "";
const origin = process.env.NEXT_PUBLIC_IMAGE_ORIGIN?.replace(/\/$/, "") || "";

/**
 * Serves resized AVIF/WebP through Cloudflare Image Transformations.
 * Without NEXT_PUBLIC_CF_IMAGE_HOST the original file is used, so local
 * dev and GitHub Pages keep working before R2 is connected.
 *
 * Same-host:  https://images.example.com/cdn-cgi/image/width=800,format=auto/images/a.jpg
 * Remote R2:  https://example.com/cdn-cgi/image/width=800,format=auto/https://pub.r2.dev/images/a.jpg
 */
export default function cloudflareImageLoader({
  src,
  width,
  quality,
}: LoaderProps): string {
  if (!src || src.startsWith("data:") || src.startsWith("blob:")) return src;
  if (!zone) return src;
  if (src.startsWith("http") && !src.startsWith(origin || zone)) return src;

  const params = [
    `width=${width}`,
    `quality=${quality ?? 75}`,
    "format=auto",
    "fit=scale-down",
  ].join(",");

  if (origin) {
    const source = src.startsWith("http")
      ? src
      : `${origin}${src.startsWith("/") ? src : `/${src}`}`;
    return `${zone}/cdn-cgi/image/${params}/${source}`;
  }

  const path = src.startsWith("/") ? src.slice(1) : src;
  return `${zone}/cdn-cgi/image/${params}/${path}`;
}
