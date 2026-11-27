"use client";

import { useEffect, useState } from "react";
import { assetUrl } from "@/lib/asset-url";

const slides = [
  { src: assetUrl("/images/asna-hero-model.jpg"), alt: "Modèle blonde présentant une bague sertie ASNA" },
  { src: assetUrl("/images/asna-hero-single-earring.jpg"), alt: "Boucle d’oreille ASNA en argent sur un fond texturé noir" },
  { src: assetUrl("/images/asna-hero-pair-earrings.jpg"), alt: "Paire de boucles d’oreilles pavées ASNA" },
];

export default function HeroImageCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <div className="hero-image-slides" aria-live="off">
      {slides.map((slide, index) => (
        <img
          className={`hero-image-slide${index === activeSlide ? " is-active" : ""}`}
          key={slide.src}
          src={slide.src}
          alt={index === activeSlide ? slide.alt : ""}
          aria-hidden={index !== activeSlide}
        />
      ))}
    </div>
  );
}
