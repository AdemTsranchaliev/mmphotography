"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";

type Variant = "hero" | "solid";

const links = [
  { href: "/#services", label: "Услуги", id: "services" },
  { href: "/#works", label: "Портфолио", id: "works" },
  { href: "/galeria/", label: "Галерия" },
  { href: "/#about", label: "За нас", id: "about" },
  { href: "/#contact", label: "Контакти", id: "contact" },
] as const;

const HEADER_OFFSET = 88;

function basePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH || "";
}

function normalizePath(pathname: string) {
  const base = basePath();
  let path = pathname;
  if (base && path.startsWith(base)) path = path.slice(base.length) || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

function isHomePath(pathname: string) {
  return normalizePath(pathname) === "/";
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  return true;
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
    if (!isHomePath(pathname)) return;
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToId(hash), 80);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  function goToSection(id: string) {
    setOpen(false);
    const hashUrl = `${basePath()}/#${id}`;

    if (isHomePath(pathname)) {
      if (!scrollToId(id)) {
        router.push(`/#${id}`);
        return;
      }
      window.history.replaceState(null, "", hashUrl);
      return;
    }

    router.push(`/#${id}`);
  }

  function onLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    id?: string,
  ) {
    if (!id) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    goToSection(id);
  }

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 ${
        scrolled || variant === "solid" || open ? "is-scrolled py-4" : "py-6"
      } ${open ? "is-open" : ""}`}
    >
      <div className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="header-brand flex items-center gap-2.5 text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-8 w-10 shrink-0" />
          <span className="font-script text-[clamp(1.25rem,4.2vw,1.75rem)] leading-none whitespace-nowrap">
            M&amp;M Photography
          </span>
        </Link>

        <nav className="header-nav hidden items-center gap-6 text-[0.68rem] tracking-[0.16em] text-cream/95 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={(event) =>
                onLinkClick(event, "id" in link ? link.id : undefined)
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle relative z-50 flex h-11 w-11 items-center justify-center text-cream lg:hidden"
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
            className="fixed inset-0 z-40 bg-ink/35 lg:hidden"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-50 border-t border-line bg-champagne px-6 py-8 shadow-[0_18px_40px_rgba(22,13,11,0.12)] lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-line/70 py-3.5 text-sm tracking-[0.16em] text-ink uppercase transition hover:text-brown"
                  onClick={(event) =>
                    onLinkClick(event, "id" in link ? link.id : undefined)
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
