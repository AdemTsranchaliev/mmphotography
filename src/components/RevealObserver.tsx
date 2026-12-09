"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!elements.length) return;

    const show = (el: HTMLElement) => el.classList.add("is-visible");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 12% 0px" },
    );

    const revealInView = () => {
      elements.forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.bottom > 0 && box.top < window.innerHeight) show(el);
      });
    };

    elements.forEach((el) => observer.observe(el));
    revealInView();
    window.addEventListener("scroll", revealInView, { passive: true });
    const timer = window.setTimeout(revealInView, 250);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealInView);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
