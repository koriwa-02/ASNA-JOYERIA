"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { WCProduct } from "@/lib/woocommerce";
import { decodeHtmlEntities, formatPrice } from "@/lib/text";
import { matchesProductCategory } from "@/lib/product-category";

const slideTypes = [
  { label: "Boucles", slug: "boucle", description: "Des lignes délicates pour une touche de lumière." },
  { label: "Piercings", slug: "piercing", description: "Choisissez la pièce qui vous ressemble, du lobe à l’hélix." },
  { label: "Créoles", slug: "creoles", description: "Des créoles lumineuses, pensées pour accompagner vos gestes." },
];

export default function HeroProductCarousel({ products }: { products: WCProduct[] }) {
  const slides = useMemo(() => slideTypes.map((type) => {
    const matches = products.filter((product) => matchesProductCategory(product, type.slug));
    const product = matches.find((item) => item.is_in_stock && item.images?.[0]) || matches.find((item) => item.images?.[0]);
    return { ...type, product };
  }), [products]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || slides.length < 2) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % slides.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, reducedMotion, slides.length]);

  const active = slides[activeIndex];
  const currentProduct = active?.product;

  return <section
    className="hero-product-carousel"
    aria-label="Produits ASNA JOYERIA"
    aria-roledescription="carrousel"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}
  >
    <div className="hero-carousel-topline"><span>ASNA JOYERIA</span><span>{String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span></div>
    <header className="hero-carousel-heading" aria-live="off" key={`heading-${activeIndex}`}>
      <span>COLLECTION ASNA</span>
      <h2>{active?.label || "Bijoux"}</h2>
      <p>NOUVELLE SÉLECTION</p>
    </header>
    <div className="hero-product-stage" aria-live="off">
      {slides.map((slide, index) => <div className={`hero-carousel-slide${index === activeIndex ? " is-active" : ""}`} aria-hidden={index !== activeIndex} key={slide.slug}>
        {slide.product?.images?.[0] ? <img src={slide.product.images[0].src} alt={index === activeIndex ? decodeHtmlEntities(slide.product.images[0].alt || slide.product.name) : ""} /> : <span className="hero-carousel-no-image">ASNA JOYERIA</span>}
      </div>)}
    </div>
    <div className="hero-carousel-product-caption" aria-live="off" key={`caption-${activeIndex}`}>
      <div><strong>{currentProduct ? decodeHtmlEntities(currentProduct.name) : active?.label}</strong><span>ASNA JOYERIA</span></div>
      <span>{currentProduct ? formatPrice(currentProduct.prices.price, currentProduct.prices.currency_code, currentProduct.prices.currency_minor_unit) : ""}</span>
    </div>
    <div className="hero-carousel-bottom">
      {currentProduct && <Link className="hero-carousel-view-product" href={`/products/${currentProduct.slug}`}>VOIR LA PIÈCE <i>↗</i></Link>}
      <div className="hero-carousel-controls">
        <div className="hero-carousel-type-tabs" role="group" aria-label="Choisir une catégorie">
          {slides.map((slide, index) => <button type="button" key={slide.slug} aria-pressed={index === activeIndex} aria-label={`Afficher ${slide.label}`} onClick={() => setActiveIndex(index)}>{slide.label}</button>)}
        </div>
        <button className="hero-carousel-pause" type="button" aria-pressed={paused} aria-label={paused ? "Reprendre le carrousel" : "Mettre le carrousel en pause"} onClick={() => setPaused((value) => !value)}>{paused ? "LECTURE" : "PAUSE"}</button>
      </div>
    </div>
  </section>;
}
