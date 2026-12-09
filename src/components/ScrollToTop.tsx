"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function jumpToTop() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    jumpToTop();
    const frame = requestAnimationFrame(jumpToTop);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
