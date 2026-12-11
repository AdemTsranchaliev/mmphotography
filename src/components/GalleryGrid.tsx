"use client";

import Image from "next/image";
import {
  startTransition,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useSiteLayout } from "@/components/SiteLayout";
import {
  galleryCategories,
  galleryPhotos,
  parseGalleryCategory,
  type GalleryCategory,
} from "@/data/gallery";
import { visiblePhotosFor } from "@/lib/site-layout";

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 18;
const SWIPE_THRESHOLD = 48;

export function GalleryTotal() {
  const layout = useSiteLayout();
  return visiblePhotosFor(galleryPhotos, layout, "Всички").length;
}

export function GalleryGrid({
  category,
}: {
  category?: Exclude<GalleryCategory, "Всички">;
} = {}) {
  const [active, setActive] = useState<GalleryCategory>(category ?? "Всички");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const swipeDeltaX = useRef(0);
  const swipePointerId = useRef<number | null>(null);

  useEffect(() => {
    if (category) {
      setActive(category);
      return;
    }
    const cat = new URLSearchParams(window.location.search).get("cat");
    setActive(parseGalleryCategory(cat ?? undefined));
  }, [category]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const selected = rail.querySelector<HTMLElement>("[data-active='true']");
    if (!selected) return;
    const left =
      selected.offsetLeft - (rail.clientWidth - selected.clientWidth) / 2;
    rail.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const layout = useSiteLayout();
  const photos = useMemo(
    () => visiblePhotosFor(galleryPhotos, layout, active),
    [active, layout],
  );

  const visiblePhotos = useMemo(
    () => photos.slice(0, visibleCount),
    [photos, visibleCount],
  );

  const hasMore = visibleCount < photos.length;
  const lightbox = lightboxIndex === null ? null : photos[lightboxIndex];

  useEffect(() => {
    setLightboxIndex(null);
    setVisibleCount(INITIAL_COUNT);
  }, [active]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const neighbors = [
      photos[(lightboxIndex + 1) % photos.length],
      photos[(lightboxIndex - 1 + photos.length) % photos.length],
    ];

    for (const photo of neighbors) {
      if (!photo) continue;
      const img = new window.Image();
      img.src = photo.src;
    }
  }, [lightboxIndex, photos]);

  useEffect(() => {
    setSwipeOffset(0);
    setIsSwiping(false);
    swipeStartX.current = null;
    swipeDeltaX.current = 0;
    swipePointerId.current = null;
  }, [lightboxIndex]);

  function selectCategory(next: GalleryCategory) {
    if (category) return;
    startTransition(() => setActive(next));
    const url = new URL(window.location.href);
    if (next === "Всички") url.searchParams.delete("cat");
    else url.searchParams.set("cat", next);
    window.history.replaceState({}, "", url);
  }

  function loadMore() {
    startTransition(() => {
      setVisibleCount((count) => Math.min(count + LOAD_MORE_COUNT, photos.length));
    });
  }

  function goNext() {
    setLightboxIndex((index) =>
      index === null ? null : (index + 1) % photos.length,
    );
  }

  function goPrev() {
    setLightboxIndex((index) =>
      index === null ? null : (index - 1 + photos.length) % photos.length,
    );
  }

  function onLightboxPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipePointerId.current = event.pointerId;
    swipeStartX.current = event.clientX;
    swipeDeltaX.current = 0;
    setIsSwiping(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onLightboxPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (swipePointerId.current !== event.pointerId) return;
    if (swipeStartX.current === null) return;
    const delta = event.clientX - swipeStartX.current;
    swipeDeltaX.current = delta;
    setSwipeOffset(delta);
  }

  function finishSwipe(pointerId: number) {
    if (swipePointerId.current !== pointerId) return;
    const delta = swipeDeltaX.current;
    swipePointerId.current = null;
    swipeStartX.current = null;
    swipeDeltaX.current = 0;
    setIsSwiping(false);
    setSwipeOffset(0);

    if (delta <= -SWIPE_THRESHOLD) goNext();
    else if (delta >= SWIPE_THRESHOLD) goPrev();
  }

  function onLightboxPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    finishSwipe(event.pointerId);
  }

  function onLightboxPointerCancel(event: ReactPointerEvent<HTMLDivElement>) {
    finishSwipe(event.pointerId);
  }

  return (
    <div>
      {category ? (
        <p className="mb-6 text-sm tracking-[0.08em] text-muted">
          {photos.length} кадъра
        </p>
      ) : (
      <div className="sticky top-[calc(4.15rem+env(safe-area-inset-top))] z-20 -mx-3 mb-5 border-y border-line bg-champagne/92 py-2.5 backdrop-blur-md sm:top-[4.5rem] sm:-mx-6 sm:mb-12 sm:py-4 md:-mx-10 md:mb-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 md:px-10">
          <p className="shrink-0 text-[0.68rem] tracking-[0.22em] text-brown uppercase">
            Категории
          </p>
          <p className="shrink-0 text-xs tracking-[0.08em] text-muted sm:text-sm">
            {Math.min(visibleCount, photos.length)} / {photos.length}
          </p>
        </div>

        <div className="relative mt-2 sm:mt-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-champagne via-champagne/80 to-transparent md:w-12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-champagne via-champagne/80 to-transparent md:w-12"
          />

          <div
            ref={railRef}
            className="category-rail flex gap-2 overflow-x-auto px-3 pb-1 sm:px-6 md:gap-2.5 md:px-10"
            role="tablist"
            aria-label="Категории в галерията"
          >
            {galleryCategories.map((name) => {
              const selected = active === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-active={selected}
                  onClick={() => selectCategory(name)}
                  className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border px-3.5 text-[0.68rem] tracking-[0.12em] uppercase transition sm:text-[0.7rem] sm:tracking-[0.14em] md:px-4 ${
                    selected
                      ? "border-ink bg-ink text-champagne"
                      : "border-line bg-transparent text-brown hover:border-sage hover:text-ink"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      )}

      <div className="grid grid-cols-2 gap-1.5 sm:gap-3 md:grid-cols-3 md:gap-4">
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="gallery-item media-frame group relative aspect-[3/4] overflow-hidden text-left"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              quality={75}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              className="bg-beige/35 object-cover"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="caption pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 sm:gap-3 sm:p-4 md:p-5">
              <span className="max-w-full truncate text-[0.58rem] tracking-[0.08em] text-champagne uppercase sm:text-[0.68rem] sm:tracking-[0.18em]">
                {photo.category}
              </span>
              <span className="hidden font-script text-2xl leading-none text-sage sm:inline">
                view
              </span>
            </div>
          </button>
        ))}
      </div>

      {photos.length === 0 && (
        <p className="text-muted">Няма снимки в тази категория засега.</p>
      )}

      {hasMore && (
        <div className="mt-8 flex flex-col items-center gap-3 sm:mt-12 sm:gap-4">
          <p className="text-sm text-muted">
            Показани {Math.min(visibleCount, photos.length)} от {photos.length}
          </p>
          <button type="button" className="btn-primary w-full max-w-xs sm:w-auto" onClick={loadMore}>
            Зареди още
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}

      {lightbox && lightboxIndex !== null && (
        <div
          className="lightbox-enter fixed inset-0 z-[80] flex items-center justify-center bg-ink px-0 pt-[max(3.25rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4 md:bg-ink/96 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-10 flex h-11 items-center px-2 text-[0.72rem] tracking-[0.18em] text-champagne/80 uppercase transition hover:text-champagne"
            onClick={() => setLightboxIndex(null)}
          >
            Затвори
          </button>

          <button
            type="button"
            className="absolute top-1/2 left-1 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-2xl text-champagne/70 transition hover:text-champagne sm:flex md:left-3"
            aria-label="Предишна"
            onClick={(event) => {
              event.stopPropagation();
              goPrev();
            }}
          >
            ←
          </button>

          <button
            type="button"
            className="absolute top-1/2 right-1 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-2xl text-champagne/70 transition hover:text-champagne sm:flex md:right-3"
            aria-label="Следваща"
            onClick={(event) => {
              event.stopPropagation();
              goNext();
            }}
          >
            →
          </button>

          <div
            className="relative flex w-full max-w-5xl touch-pan-y flex-col items-center"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={onLightboxPointerDown}
            onPointerMove={onLightboxPointerMove}
            onPointerUp={onLightboxPointerUp}
            onPointerCancel={onLightboxPointerCancel}
          >
            <div
              className="relative flex max-h-[62svh] w-full items-center justify-center sm:max-h-[78vh]"
              style={{
                transform: `translateX(${swipeOffset}px)`,
                transition: isSwiping
                  ? "none"
                  : "transform 220ms ease-out",
                opacity: Math.max(0.45, 1 - Math.abs(swipeOffset) / 420),
              }}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1600}
                height={2000}
                draggable={false}
                className="max-h-[62svh] w-auto max-w-full select-none object-contain sm:max-h-[78vh]"
                sizes="100vw"
                priority
              />
            </div>
            <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-champagne/15 px-2 pt-3 sm:mt-5 sm:items-end sm:gap-4 sm:px-0 sm:pt-4">
              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl text-champagne sm:hidden"
                aria-label="Предишна"
                onClick={goPrev}
              >
                ←
              </button>
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <p className="truncate font-script text-2xl text-champagne sm:text-3xl">
                  {lightbox.category}
                </p>
                <p className="mt-1 text-[0.62rem] tracking-[0.16em] text-beige uppercase sm:hidden">
                  {lightboxIndex + 1} / {photos.length}
                </p>
                <p className="mt-1 hidden text-[0.68rem] tracking-[0.18em] text-beige uppercase sm:block">
                  M&amp;M Photography
                </p>
              </div>
              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl text-champagne sm:hidden"
                aria-label="Следваща"
                onClick={goNext}
              >
                →
              </button>
              <span className="hidden text-sm tracking-[0.14em] text-beige uppercase sm:inline">
                {lightboxIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
