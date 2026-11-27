"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => { target.dataset.revealVisible = ""; });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        target.dataset.revealVisible = "";
        delete target.dataset.revealPending;
        observer.unobserve(target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });

    targets.forEach((target) => {
      target.dataset.revealPending = "";
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
