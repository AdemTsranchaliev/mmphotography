"use client";

import Image from "next/image";
import bundledJson from "../../public/site-layout.json";
import { blankLayout, parseSiteLayout, type SiteLayout } from "@/lib/site-layout";

const siteLayout: SiteLayout = parseSiteLayout(bundledJson) ?? blankLayout();

export function useSiteLayout() {
  return siteLayout;
}

export function CoverImage({
  slot,
  fallbackSrc,
  fallbackAlt,
  className,
  sizes,
  priority = false,
}: {
  slot: "gallery" | string;
  fallbackSrc: string;
  fallbackAlt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const layout = useSiteLayout();
  const chosen =
    slot === "gallery" ? layout.covers.gallery : layout.covers.services[slot];

  return (
    <Image
      src={chosen?.src || fallbackSrc}
      alt={fallbackAlt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
