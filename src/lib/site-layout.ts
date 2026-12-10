import type { GalleryCategory, GalleryPhoto } from "@/data/gallery";
import { servicePages } from "@/data/services";

export type CoverRef = {
  id: string;
  src: string;
};

export type SiteLayout = {
  version: 1;
  updatedAt: string | null;
  order: string[];
  hidden: string[];
  covers: {
    gallery: CoverRef | null;
    services: Record<string, CoverRef>;
  };
};

export function blankLayout(): SiteLayout {
  return {
    version: 1,
    updatedAt: null,
    order: [],
    hidden: [],
    covers: { gallery: null, services: {} },
  };
}

function isCoverRef(value: unknown): value is CoverRef {
  if (!value || typeof value !== "object") return false;
  const cover = value as CoverRef;
  return (
    typeof cover.id === "string" &&
    cover.id.length > 0 &&
    cover.id.length < 80 &&
    typeof cover.src === "string" &&
    cover.src.length < 300 &&
    (cover.src.startsWith("/") || cover.src.startsWith("https://"))
  );
}

export function parseSiteLayout(value: unknown): SiteLayout | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const coversRaw =
    raw.covers && typeof raw.covers === "object"
      ? (raw.covers as Record<string, unknown>)
      : {};
  const servicesRaw =
    coversRaw.services && typeof coversRaw.services === "object"
      ? (coversRaw.services as Record<string, unknown>)
      : {};
  const services: Record<string, CoverRef> = {};

  for (const [key, cover] of Object.entries(servicesRaw)) {
    if (!/^[a-z0-9-]{1,40}$/.test(key) || !isCoverRef(cover)) continue;
    services[key] = { id: cover.id, src: cover.src };
  }

  const strings = (input: unknown) =>
    Array.isArray(input)
      ? input.filter(
          (item): item is string =>
            typeof item === "string" && item.length > 0 && item.length < 80,
        )
      : [];

  return {
    version: 1,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
    order: strings(raw.order),
    hidden: strings(raw.hidden),
    covers: {
      gallery: isCoverRef(coversRaw.gallery)
        ? { id: coversRaw.gallery.id, src: coversRaw.gallery.src }
        : null,
      services,
    },
  };
}

export function layoutTime(layout: SiteLayout) {
  if (!layout.updatedAt) return 0;
  const time = Date.parse(layout.updatedAt);
  return Number.isNaN(time) ? 0 : time;
}

export function newestLayout(
  fallback: SiteLayout,
  ...rest: Array<SiteLayout | null | undefined>
): SiteLayout {
  return rest.reduce<SiteLayout>((best, item) => {
    if (!item) return best;
    return layoutTime(item) >= layoutTime(best) ? item : best;
  }, fallback);
}

export function serviceSlugFor(category: GalleryCategory) {
  if (category === "Всички") return null;
  return servicePages.find((page) => page.category === category)?.slug ?? null;
}

export function serviceLabelFor(slug: string) {
  return servicePages.find((page) => page.slug === slug)?.label ?? slug;
}

export function fullOrder(photos: GalleryPhoto[], layout: SiteLayout) {
  const known = new Set(photos.map((photo) => photo.id));
  const seen = new Set<string>();
  const order: string[] = [];

  for (const id of layout.order) {
    if (!known.has(id) || seen.has(id)) continue;
    seen.add(id);
    order.push(id);
  }

  for (const photo of photos) {
    if (seen.has(photo.id)) continue;
    order.push(photo.id);
  }

  return order;
}

export function arrangedPhotos(
  photos: GalleryPhoto[],
  layout: SiteLayout,
  category: GalleryCategory,
) {
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  return fullOrder(photos, layout)
    .map((id) => byId.get(id))
    .filter((photo): photo is GalleryPhoto => {
      if (!photo) return false;
      return category === "Всички" || photo.category === category;
    });
}

export function visiblePhotosFor(
  photos: GalleryPhoto[],
  layout: SiteLayout,
  category: GalleryCategory,
) {
  const hidden = new Set(layout.hidden);
  return arrangedPhotos(photos, layout, category).filter(
    (photo) => !hidden.has(photo.id),
  );
}

export function applyCategoryOrder(
  photos: GalleryPhoto[],
  layout: SiteLayout,
  category: GalleryCategory,
  nextIds: string[],
): SiteLayout {
  const known = new Set(photos.map((photo) => photo.id));
  const uniqueNext = nextIds.filter((id, index) => {
    return known.has(id) && nextIds.indexOf(id) === index;
  });

  if (category === "Всички") {
    const missing = fullOrder(photos, layout).filter(
      (id) => !uniqueNext.includes(id),
    );
    return { ...layout, order: [...uniqueNext, ...missing] };
  }

  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  const queue = [...uniqueNext];
  const order = fullOrder(photos, layout).map((id) => {
    const photo = byId.get(id);
    if (!photo || photo.category !== category) return id;
    return queue.shift() ?? id;
  });

  for (const id of queue) order.push(id);
  return { ...layout, order };
}

function withoutCover(layout: SiteLayout, photoId: string): SiteLayout["covers"] {
  const services = Object.fromEntries(
    Object.entries(layout.covers.services).filter(([, cover]) => cover.id !== photoId),
  );
  return {
    gallery: layout.covers.gallery?.id === photoId ? null : layout.covers.gallery,
    services,
  };
}

export function toggleHidden(layout: SiteLayout, photo: GalleryPhoto): SiteLayout {
  const hidden = new Set(layout.hidden);
  if (hidden.has(photo.id)) {
    hidden.delete(photo.id);
    return { ...layout, hidden: [...hidden] };
  }

  hidden.add(photo.id);
  return {
    ...layout,
    hidden: [...hidden],
    covers: withoutCover(layout, photo.id),
  };
}

export function toggleGalleryCover(
  layout: SiteLayout,
  photo: GalleryPhoto,
): SiteLayout {
  const selected = layout.covers.gallery?.id === photo.id;
  return {
    ...layout,
    hidden: layout.hidden.filter((id) => id !== photo.id),
    covers: {
      ...layout.covers,
      gallery: selected ? null : { id: photo.id, src: photo.src },
    },
  };
}

export function toggleServiceCover(
  layout: SiteLayout,
  photo: GalleryPhoto,
): SiteLayout {
  const slug = serviceSlugFor(photo.category);
  if (!slug) return layout;
  const selected = layout.covers.services[slug]?.id === photo.id;
  const services = { ...layout.covers.services };
  if (selected) delete services[slug];
  else services[slug] = { id: photo.id, src: photo.src };

  return {
    ...layout,
    hidden: layout.hidden.filter((id) => id !== photo.id),
    covers: { ...layout.covers, services },
  };
}

export function layoutForSave(
  photos: GalleryPhoto[],
  layout: SiteLayout,
): SiteLayout {
  const order = fullOrder(photos, layout);
  const known = new Set(order);
  const services: Record<string, CoverRef> = {};
  const coverIds = new Set<string>();

  for (const page of servicePages) {
    const cover = layout.covers.services[page.slug];
    if (!cover || !known.has(cover.id)) continue;
    const photo = photos.find((item) => item.id === cover.id);
    if (!photo) continue;
    services[page.slug] = { id: photo.id, src: photo.src };
    coverIds.add(photo.id);
  }

  const galleryPhoto = layout.covers.gallery
    ? photos.find((photo) => photo.id === layout.covers.gallery?.id)
    : undefined;
  if (galleryPhoto) coverIds.add(galleryPhoto.id);

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    order,
    hidden: layout.hidden.filter((id) => known.has(id) && !coverIds.has(id)),
    covers: {
      gallery: galleryPhoto
        ? { id: galleryPhoto.id, src: galleryPhoto.src }
        : null,
      services,
    },
  };
}

export function sameArrangement(
  photos: GalleryPhoto[],
  left: SiteLayout,
  right: SiteLayout,
) {
  const a = layoutForSave(photos, left);
  const b = layoutForSave(photos, right);
  a.updatedAt = null;
  b.updatedAt = null;
  return JSON.stringify(a) === JSON.stringify(b);
}
