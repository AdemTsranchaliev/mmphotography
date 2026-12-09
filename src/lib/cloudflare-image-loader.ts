type LoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

/** One cached transformation per screen class, not a new size for every pixel. */
const widths = [256, 480, 768, 1280, 1920] as const;

const zone = process.env.NEXT_PUBLIC_CF_IMAGE_HOST?.replace(/\/$/, "") || "";
const origin = process.env.NEXT_PUBLIC_IMAGE_ORIGIN?.replace(/\/$/, "") || "";

function snapWidth(width: number) {
  return widths.find((size) => size >= width) ?? widths[widths.length - 1];
}

function qualityFor(width: number) {
  if (width <= 480) return 68;
  if (width <= 768) return 72;
  if (width <= 1280) return 75;
  return 78;
}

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

  const snapped = snapWidth(width);
  const params = [
    `width=${snapped}`,
    `quality=${quality ?? qualityFor(snapped)}`,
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
