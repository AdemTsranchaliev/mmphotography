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
import {
  galleryCategories,
  galleryPhotos,
  parseGalleryCategory,
  type GalleryCategory,
} from "@/data/gallery";

const PAGE_SIZE = 12;
const SWIPE_THRESHOLD = 48;

export function GalleryGrid({
  category,
}: {
  category?: Exclude<GalleryCategory, "Всички">;
} = {}) {
  const [active, setActive] = useState<GalleryCategory>(category ?? "Всички");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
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
    selected?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active]);

  const photos = useMemo(() => {
    if (active === "Всички") return galleryPhotos;
    return galleryPhotos.filter((photo) => photo.category === active);
  }, [active]);

  const visiblePhotos = useMemo(
    () => photos.slice(0, visibleCount),
    [photos, visibleCount],
  );

  const hasMore = visibleCount < photos.length;
  const lightbox = lightboxIndex === null ? null : photos[lightboxIndex];

  useEffect(() => {
    setLightboxIndex(null);
    setVisibleCount(PAGE_SIZE);
  }, [active]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        startTransition(() => {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, photos.length));
        });
      },
      { rootMargin: "800px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, photos.length, visibleCount]);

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
      setVisibleCount((count) => Math.min(count + PAGE_SIZE, photos.length));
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
      <div className="sticky top-[4.5rem] z-20 -mx-6 mb-12 border-y border-line bg-champagne/92 py-4 backdrop-blur-md md:-mx-10 md:mb-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 md:px-10">
          <p className="shrink-0 text-[0.68rem] tracking-[0.28em] text-brown uppercase">
            Категории
          </p>
          <p className="shrink-0 text-sm tracking-[0.08em] text-muted">
            {Math.min(visibleCount, photos.length)} / {photos.length} кадъра
          </p>
        </div>

        <div className="relative mt-3">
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
            className="category-rail flex gap-2 overflow-x-auto px-6 pb-1 md:gap-2.5 md:px-10"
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
                  className={`shrink-0 whitespace-nowrap border px-3.5 py-2 text-[0.7rem] tracking-[0.14em] uppercase transition md:px-4 ${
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

      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4">
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="gallery-item media-frame group relative aspect-[3/4] overflow-hidden text-left"
          >
            <Image
              src={photo.thumb}
              alt={photo.alt}
              fill
              loading={index < 4 ? "eager" : "lazy"}
              decoding="async"
              className="bg-beige/35 object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="caption pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:gap-3 sm:p-4 md:p-5">
              <span className="text-[0.58rem] tracking-[0.14em] text-champagne uppercase sm:text-[0.68rem] sm:tracking-[0.18em]">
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
        <div ref={sentinelRef} className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-muted">
            Показани {visibleCount} от {photos.length}
          </p>
          <button type="button" className="btn-primary" onClick={loadMore}>
            Покажи още
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}

      {lightbox && lightboxIndex !== null && (
        <div
          className="lightbox-enter fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 z-10 text-[0.72rem] tracking-[0.18em] text-champagne/80 uppercase transition hover:text-champagne"
            onClick={() => setLightboxIndex(null)}
          >
            Затвори
          </button>

          <button
            type="button"
            className="absolute top-1/2 left-2 z-10 -translate-y-1/2 px-3 py-6 text-2xl text-champagne/70 transition hover:text-champagne md:left-3"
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
            className="absolute top-1/2 right-2 z-10 -translate-y-1/2 px-3 py-6 text-2xl text-champagne/70 transition hover:text-champagne md:right-3"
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
              className="relative flex max-h-[72vh] w-full items-center justify-center sm:max-h-[78vh]"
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
                className="max-h-[72vh] w-auto max-w-full select-none object-contain sm:max-h-[78vh]"
                sizes="100vw"
                priority
              />
            </div>
            <div className="mt-4 flex w-full items-end justify-between gap-3 border-t border-champagne/15 pt-4 sm:mt-5 sm:gap-4">
              <div>
                <p className="font-script text-2xl text-champagne sm:text-3xl">
                  {lightbox.category}
                </p>
                <p className="mt-1 text-[0.62rem] tracking-[0.16em] text-beige uppercase sm:text-[0.68rem] sm:tracking-[0.18em]">
                  M&amp;M Photography
                </p>
              </div>
              <span className="text-xs tracking-[0.14em] text-beige uppercase sm:text-sm">
                {lightboxIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
