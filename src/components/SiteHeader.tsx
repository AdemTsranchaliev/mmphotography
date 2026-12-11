"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { menuLinks } from "@/data/services";

type Variant = "hero" | "solid";

function basePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH || "";
}

function normalizePath(pathname: string) {
  const base = basePath();
  let path = pathname.split("?")[0]?.split("#")[0] || "/";
  if (base && path.startsWith(base)) path = path.slice(base.length) || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

function isCurrent(pathname: string, href: string) {
  return normalizePath(pathname) === normalizePath(href);
}

export function SiteHeader({ variant = "hero" }: { variant?: Variant }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(variant === "solid");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (variant === "solid") {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function goTopIfCurrent(href: string) {
    if (!isCurrent(pathname, href)) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (normalizePath(pathname) !== "/") return;
    const hash = window.location.hash;
    if (hash === "#contact") router.replace("/kontakti/");
    if (hash === "#works" || hash === "#services") router.replace("/#services");
  }, [pathname, router]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 pt-[max(0.65rem,env(safe-area-inset-top))] ${
        scrolled || variant === "solid" || open ? "is-scrolled pb-3" : "pb-5"
      } ${open ? "is-open" : ""}`}
    >
      <div className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 sm:px-5 md:px-10">
        <Link
          href="/"
          className="header-brand flex min-w-0 items-center gap-2.5 text-cream"
          onClick={() => {
            setOpen(false);
            goTopIfCurrent("/");
          }}
        >
          <BrandMark className="h-9 w-auto shrink-0" />
          <span className="font-script text-[1.35rem] leading-none whitespace-nowrap sm:text-[clamp(1.2rem,3vw,1.65rem)]">
            M&amp;M Photography
          </span>
        </Link>

        <nav className="header-nav hidden items-center gap-2.5 text-[0.58rem] tracking-[0.08em] text-cream/95 uppercase xl:flex 2xl:gap-3.5 2xl:text-[0.62rem] 2xl:tracking-[0.1em]">
          {menuLinks.map((link) => {
            const current = isCurrent(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`nav-link whitespace-nowrap ${current ? "is-active" : ""}`}
                onClick={() => goTopIfCurrent(link.href)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="menu-toggle relative z-50 flex h-11 w-11 items-center justify-center text-cream xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Затвори меню" : "Отвори меню"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Меню</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-px w-full bg-current transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-full bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-full bg-current transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Затвори меню"
            className="fixed inset-0 z-40 bg-ink/35 xl:hidden"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-champagne px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_18px_40px_rgba(22,13,11,0.12)] sm:px-5 sm:py-4 xl:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col">
              {menuLinks.map((link) => {
                const current = isCurrent(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-12 items-center border-b border-line/70 text-sm tracking-[0.14em] uppercase ${
                      current ? "text-brown" : "text-ink"
                    }`}
                    onClick={() => {
                      setOpen(false);
                      goTopIfCurrent(link.href);
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
