"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  galleryPhotos,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/gallery";
import { servicePages } from "@/data/services";
import {
  applyCategoryOrder,
  arrangedPhotos,
  blankLayout,
  layoutForSave,
  parseSiteLayout,
  sameArrangement,
  toggleGalleryCover,
  toggleHidden,
  type SiteLayout,
} from "@/lib/site-layout";
import { useSiteLayout } from "@/components/SiteLayout";

const draftKey = "mm-site-layout-draft";
const holdMs = 170;

type CoverTarget = "gallery" | (typeof servicePages)[number]["slug"];

type Gesture = {
  pointerId: number;
  id: string;
  x: number;
  y: number;
  mode: "pending" | "drag";
  timer: number;
  element: HTMLElement;
};

function subscribeDraft() {
  return () => {};
}

function readDraftRaw() {
  return localStorage.getItem(draftKey);
}

function readDraft(raw: string | null) {
  if (!raw) return null;
  try {
    return parseSiteLayout(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeDraft(layout: SiteLayout) {
  try {
    localStorage.setItem(draftKey, JSON.stringify(layout));
  } catch {
    /* The arrangement still stays on screen. */
  }
}

function setPageCover(layout: SiteLayout, slug: string, photo: GalleryPhoto): SiteLayout {
  return {
    ...layout,
    hidden: layout.hidden.filter((id) => id !== photo.id),
    covers: {
      ...layout.covers,
      services: {
        ...layout.covers.services,
        [slug]: { id: photo.id, src: photo.src },
      },
    },
  };
}

export function ArrangeBoard() {
  const siteLayout = useSiteLayout();
  const draftRaw = useSyncExternalStore(subscribeDraft, readDraftRaw, () => null);
  const [edited, setEdited] = useState<SiteLayout | null>(null);
  const [message, setMessage] = useState("");
  const [section, setSection] = useState<GalleryCategory>("Всички");
  const [coverTarget, setCoverTarget] = useState<CoverTarget | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const layout = edited ?? readDraft(draftRaw) ?? siteLayout;
  const layoutRef = useRef(layout);
  const sectionRef = useRef<GalleryCategory>("Всички");
  const gesture = useRef<Gesture | null>(null);
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const dirty = !sameArrangement(galleryPhotos, layout, siteLayout);

  useEffect(() => {
    if (!gesture.current) layoutRef.current = layout;
  }, [layout]);

  useEffect(() => {
    sectionRef.current = section;
  }, [section]);

  useEffect(() => {
    if (!dirty) return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  useEffect(() => {
    return () => {
      if (gesture.current) window.clearTimeout(gesture.current.timer);
    };
  }, []);

  function commit(next: SiteLayout, persist = true) {
    layoutRef.current = next;
    setEdited(next);
    if (persist) writeDraft(next);
    setMessage("");
  }

  function reorder(id: string, to: number) {
    const current = layoutRef.current;
    const scope = sectionRef.current;
    const ids = arrangedPhotos(galleryPhotos, current, scope).map((photo) => photo.id);
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length || from === to) return;
    const nextIds = ids.slice();
    const [item] = nextIds.splice(from, 1);
    nextIds.splice(to, 0, item);
    commit(applyCategoryOrder(galleryPhotos, current, scope, nextIds), false);
  }

  function placeGhost(x: number, y: number, src?: string) {
    const ghost = ghostRef.current;
    if (!ghost) return;
    if (src) {
      const image = ghost.querySelector("img");
      if (image) image.src = src;
      ghost.hidden = false;
    }
    ghost.style.transform = `translate(${x}px, ${y}px) translate(-50%, -60%)`;
  }

  function hideGhost() {
    const ghost = ghostRef.current;
    if (!ghost) return;
    ghost.hidden = true;
  }

  function startDrag(current: Gesture, x: number, y: number) {
    if (current.mode === "drag") return;
    current.mode = "drag";
    window.clearTimeout(current.timer);
    try {
      current.element.setPointerCapture(current.pointerId);
    } catch {
      /* The pointer is already gone. The drag still follows the move events. */
    }
    const photo = galleryPhotos.find((item) => item.id === current.id);
    setDraggingId(current.id);
    placeGhost(x, y, photo?.thumb);
  }

  function finishGesture(tap: boolean) {
    const current = gesture.current;
    gesture.current = null;
    if (!current) return;
    window.clearTimeout(current.timer);
    if (current.mode === "drag") {
      writeDraft(layoutRef.current);
      setDraggingId(null);
      setOverIndex(null);
      hideGhost();
      return;
    }
    if (!tap) return;
    const photo = galleryPhotos.find((item) => item.id === current.id);
    if (!photo) return;
    if (coverTarget === "gallery") {
      commit(toggleGalleryCover(layoutRef.current, photo));
      setCoverTarget(null);
      return;
    }
    if (coverTarget) {
      commit(setPageCover(layoutRef.current, coverTarget, photo));
      setCoverTarget(null);
      return;
    }
    commit(toggleHidden(layoutRef.current, photo));
  }

  function onPointerDown(event: ReactPointerEvent<HTMLLIElement>, photo: GalleryPhoto) {
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;
    const element = event.currentTarget;
    const next: Gesture = {
      pointerId: event.pointerId,
      id: photo.id,
      x: event.clientX,
      y: event.clientY,
      mode: "pending",
      timer: 0,
      element,
    };
    next.timer = window.setTimeout(() => {
      if (gesture.current === next) startDrag(next, next.x, next.y);
    }, holdMs);
    gesture.current = next;
    if (event.pointerType === "mouse") {
      window.clearTimeout(next.timer);
      try {
        element.setPointerCapture(event.pointerId);
      } catch {
        /* A click still toggles the photo when capture is unavailable. */
      }
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLLIElement>) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const distance = Math.hypot(event.clientX - current.x, event.clientY - current.y);

    if (current.mode === "pending") {
      if (event.pointerType === "mouse" && distance > 4) {
        startDrag(current, event.clientX, event.clientY);
      } else if (distance > 12) {
        window.clearTimeout(current.timer);
        gesture.current = null;
        return;
      } else {
        return;
      }
    }

    if (current.mode !== "drag") return;
    event.preventDefault();
    placeGhost(event.clientX, event.clientY);
    if (event.clientY < 88) window.scrollBy(0, -16);
    else if (event.clientY > window.innerHeight - 130) window.scrollBy(0, 16);

    const stack = document.elementsFromPoint(event.clientX, event.clientY);
    const card = stack
      .map((element) => element.closest<HTMLElement>("[data-index]"))
      .find((element) => element);
    const to = Number(card?.dataset.index);
    const hitId = card?.dataset.id;
    if (!card || Number.isNaN(to) || hitId === current.id) {
      setOverIndex(null);
      return;
    }
    setOverIndex(to);
    reorder(current.id, to);
  }

  function onPointerUp(event: ReactPointerEvent<HTMLLIElement>) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    finishGesture(current.mode === "pending");
  }

  function onPointerCancel(event: ReactPointerEvent<HTMLLIElement>) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    finishGesture(false);
  }

  function fileText() {
    return `${JSON.stringify(layoutForSave(galleryPhotos, layoutRef.current), null, 2)}\n`;
  }

  function onDownload() {
    const blob = new Blob([fileText()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "podredba.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Файлът podredba.json е изтеглен. Изпратете го, за да сложим подредбата на сайта.");
  }

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(fileText());
      setMessage("Подредбата е копирана. Поставете я в съобщение и я изпратете.");
    } catch {
      setMessage("Копирането не мина. Изтеглете файла вместо това.");
    }
  }

  function onReset() {
    const confirmed = window.confirm(
      "Да се върнат всички снимки в първоначалния ред и да се махнат избраните корици?",
    );
    if (!confirmed) return;
    localStorage.removeItem(draftKey);
    const next = blankLayout();
    layoutRef.current = next;
    setEdited(next);
    setCoverTarget(null);
    setMessage("");
  }

  const photos = arrangedPhotos(galleryPhotos, layout, section);
  const hidden = new Set(layout.hidden);
  let shownRank = 0;
  const ranks = new Map<string, number>();
  for (const photo of photos) {
    if (!hidden.has(photo.id)) ranks.set(photo.id, ++shownRank);
  }
  const galleryCover = layout.covers.gallery;
  const targetLabel =
    coverTarget === "gallery"
      ? "галерията"
      : servicePages.find((page) => page.slug === coverTarget)?.label;

  return (
    <section className="px-3 pt-[calc(4.15rem+env(safe-area-inset-top))] pb-40 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-[0.7rem] tracking-[0.28em] text-brown uppercase">
          За клиентите
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-[2rem] leading-none font-light text-ink sm:text-5xl">
            Подредете снимките
          </h1>
          <button
            type="button"
            onClick={onReset}
            className="min-h-11 text-[0.68rem] tracking-[0.14em] text-brown uppercase"
          >
            Първоначален вид
          </button>
        </div>

        <ol className="mt-5 grid gap-2 text-sm text-brown sm:grid-cols-3">
          <li className="border border-line px-3 py-3">
            <span className="font-script text-2xl text-sage">1</span>
            <p className="mt-1">Задръжте снимка и я пуснете на новото място. „Всички“ реди целия сайт, а всяка секция реди само своите кадри.</p>
          </li>
          <li className="border border-line px-3 py-3">
            <span className="font-script text-2xl text-sage">2</span>
            <p className="mt-1">Натиснете снимката, за да я махнете или върнете.</p>
          </li>
          <li className="border border-line px-3 py-3">
            <span className="font-script text-2xl text-sage">3</span>
            <p className="mt-1">Във „Всички“ звездата е корица на галерията. В секция звездата е корица на тази страница.</p>
          </li>
        </ol>

        <div className="mt-5 flex items-center gap-4 border border-line bg-white/35 p-3">
          <div className="relative h-24 w-16 shrink-0 bg-beige/40">
            {galleryCover ? (
              // Thumbs are already small files. The grid is too large for the image optimizer.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={galleryCover.src} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-center text-[0.62rem] tracking-[0.12em] text-brown uppercase">
                Няма
              </div>
            )}
          </div>
          <div>
            <p className="text-[0.68rem] tracking-[0.18em] text-brown uppercase">Корица на галерията</p>
            <p className="mt-1 text-sm text-ink">
              {galleryCover
                ? "Избрана. Натиснете звездата на друга снимка, за да я смените."
                : "Натиснете звездата върху снимката, която да е отпред."}
            </p>
            <p className="mt-1 text-sm text-muted">
              {section === "Всички"
                ? `${shownRank} избрани`
                : `${shownRank} избрани в тази секция`}
              {hidden.size > 0 ? ` · ${photos.filter((photo) => hidden.has(photo.id)).length} скрити тук` : ""}
            </p>
          </div>
        </div>

        <div className="category-rail mt-4 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            aria-pressed={coverTarget === "gallery"}
            onClick={() => setCoverTarget((current) => (current === "gallery" ? null : "gallery"))}
            className={`inline-flex min-h-11 shrink-0 items-center border px-3 text-[0.68rem] tracking-[0.12em] uppercase ${
              coverTarget === "gallery"
                ? "border-ink bg-ink text-champagne"
                : "border-line text-brown"
            }`}
          >
            Корица галерия
          </button>
          {servicePages.map((page) => {
            const selected = coverTarget === page.slug;
            const chosen = layout.covers.services[page.slug];
            return (
              <button
                key={page.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => setCoverTarget((current) => (current === page.slug ? null : page.slug))}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 border px-3 text-[0.68rem] tracking-[0.12em] uppercase ${
                  selected ? "border-ink bg-ink text-champagne" : "border-line text-brown"
                }`}
              >
                {chosen ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={chosen.src} alt="" className="h-7 w-5 object-cover" />
                ) : null}
                {page.label}
              </button>
            );
          })}
        </div>

        {targetLabel ? (
          <p className="mt-3 border border-sage bg-sage/15 px-3 py-3 text-sm text-ink">
            Сега натиснете снимката за корица на {targetLabel}.
          </p>
        ) : null}

        <div className={`sticky top-[calc(4.15rem+env(safe-area-inset-top))] z-30 -mx-3 mt-4 border-y border-line bg-champagne/95 px-3 py-2 backdrop-blur-md ${draggingId ? "pointer-events-none" : ""}`}>
          <p className="mb-2 text-[0.68rem] tracking-[0.16em] text-brown uppercase">
            Какво подреждате
          </p>
          <div className="category-rail flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              aria-pressed={section === "Всички"}
              onClick={() => setSection("Всички")}
              className={`inline-flex min-h-11 shrink-0 items-center border px-3.5 text-[0.68rem] tracking-[0.12em] uppercase ${
                section === "Всички"
                  ? "border-ink bg-ink text-champagne"
                  : "border-line bg-transparent text-brown"
              }`}
            >
              Всички
            </button>
            {servicePages.map((page) => {
              const selected = section === page.category;
              return (
                <button
                  key={page.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSection(page.category)}
                  className={`inline-flex min-h-11 shrink-0 items-center border px-3.5 text-[0.68rem] tracking-[0.12em] uppercase ${
                    selected
                      ? "border-ink bg-ink text-champagne"
                      : "border-line bg-transparent text-brown"
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </div>
          <p className="mt-1 text-sm text-brown">
            {section === "Всички"
              ? "Местите всички снимки заедно."
              : `Местите само ${servicePages.find((page) => page.category === section)?.label}. Другите секции не се разместват.`}
          </p>
        </div>

        <ul
          ref={listRef}
          data-section={section}
          className="mt-4 grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        >
          {photos.map((photo, index) => {
            const kept = !hidden.has(photo.id);
            const isGalleryCover = galleryCover?.id === photo.id;
            const pageCover = servicePages.find(
              (page) => layout.covers.services[page.slug]?.id === photo.id,
            );
            const sectionPage = servicePages.find((page) => page.category === section);
            const isSectionCover =
              section !== "Всички" &&
              sectionPage !== undefined &&
              layout.covers.services[sectionPage.slug]?.id === photo.id;
            const starOn = section === "Всички" ? isGalleryCover : isSectionCover;
            const dragging = draggingId === photo.id;
            return (
              <li
                key={photo.id}
                data-index={index}
                data-id={photo.id}
                onPointerDown={(event) => onPointerDown(event, photo)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerCancel}
                onContextMenu={(event) => event.preventDefault()}
                className={`relative aspect-[3/4] touch-pan-y overflow-hidden bg-beige/30 select-none ${
                  dragging ? "opacity-30" : ""
                } ${overIndex === index && !dragging ? "ring-2 ring-sage" : ""} ${
                  starOn ? "ring-2 ring-ink" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.thumb}
                  alt={photo.alt}
                  draggable={false}
                  className={`h-full w-full object-cover ${kept ? "" : "opacity-35 grayscale"}`}
                />
                <span className="pointer-events-none absolute top-1.5 left-1.5 flex h-6 min-w-6 items-center justify-center bg-ink/80 px-1 text-[0.65rem] text-champagne">
                  {kept ? ranks.get(photo.id) : "–"}
                </span>
                <button
                  type="button"
                  aria-label={
                    section === "Всички"
                      ? isGalleryCover
                        ? "Махни корицата на галерията"
                        : "Направи корица на галерията"
                      : isSectionCover
                        ? "Махни корицата на секцията"
                        : "Направи корица на секцията"
                  }
                  aria-pressed={starOn}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => {
                    if (section === "Всички") {
                      commit(toggleGalleryCover(layoutRef.current, photo));
                    } else if (sectionPage) {
                      const currentCover = layoutRef.current.covers.services[sectionPage.slug];
                      commit(
                        currentCover?.id === photo.id
                          ? {
                              ...layoutRef.current,
                              covers: {
                                ...layoutRef.current.covers,
                                services: Object.fromEntries(
                                  Object.entries(layoutRef.current.covers.services).filter(
                                    ([slug]) => slug !== sectionPage.slug,
                                  ),
                                ),
                              },
                            }
                          : setPageCover(layoutRef.current, sectionPage.slug, photo),
                      );
                    }
                    setCoverTarget(null);
                  }}
                  className={`absolute right-1.5 bottom-1.5 flex h-10 w-10 items-center justify-center ${
                    starOn ? "bg-ink text-champagne" : "bg-champagne/90 text-ink"
                  }`}
                >
                  <Star filled={starOn} />
                </button>
                {!kept ? (
                  <span className="pointer-events-none absolute inset-x-0 bottom-12 text-center text-[0.62rem] tracking-[0.14em] text-ink uppercase">
                    Скрита
                  </span>
                ) : null}
                {pageCover ? (
                  <span className="pointer-events-none absolute right-1.5 bottom-12 left-1.5 truncate bg-ink/75 px-1 py-0.5 text-center text-[0.58rem] tracking-[0.08em] text-champagne uppercase">
                    {pageCover.label}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <div
        ref={ghostRef}
        hidden
        className="pointer-events-none fixed top-0 left-0 z-[90] h-28 w-20 shadow-[0_16px_40px_rgba(22,13,11,0.35)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="h-full w-full object-cover" />
      </div>

      <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-champagne/95 px-3 py-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] ${draggingId ? "pointer-events-none" : ""}`}>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center">
          <button type="button" onClick={onDownload} className="btn-primary min-h-11 w-full whitespace-nowrap sm:w-auto">
            Изтегли файла
          </button>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex min-h-11 w-full items-center justify-center border border-ink px-6 text-[0.72rem] tracking-[0.16em] text-ink uppercase sm:w-auto"
          >
            Копирай
          </button>
          <p className="text-sm text-brown sm:ml-auto" aria-live="polite">
            {message ||
              (dirty
                ? "Като сте готови, изтеглете файла и ни го изпратете."
                : "Всички снимки са тук. Подредете ги и изтеглете файла.")}
          </p>
        </div>
      </div>
    </section>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 3.2 14.7 9l6.3.6-4.8 4.1 1.5 6.1L12 16.8 6.3 19.8 7.8 13.7 3 9.6 9.3 9 12 3.2Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
