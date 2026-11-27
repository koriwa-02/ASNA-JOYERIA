"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { type WCProduct } from "@/lib/woocommerce";
import { decodeHtmlEntities } from "@/lib/text";
import { matchesProductCategory } from "@/lib/product-category";

const categories = [
  { slug: "all", name: "Tout voir" },
  { slug: "or-14k", name: "Or 14 carats" },
  { slug: "argent-trempe-or", name: "Argent doré" },
  { slug: "piercing", name: "Piercings" },
  { slug: "boucle", name: "Boucles" },
  { slug: "creoles", name: "Créoles" },
  { slug: "collection-elegance", name: "Collection Élégance" },
];

const locations = [
  { slug: "all", name: "Tous les emplacements" },
  { slug: "lobe-piercing", name: "Lobe" },
  { slug: "helix-piercing", name: "Hélix" },
  { slug: "conch-piercing", name: "Conch" },
  { slug: "daith-piercing", name: "Daith" },
  { slug: "tragus-piercing", name: "Tragus" },
  { slug: "nose-piercing", name: "Nez" },
];

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr");
}

function amount(product: WCProduct) {
  const minor = product.prices.currency_minor_unit ?? 2;
  return Number(product.prices.price) / 10 ** minor;
}

export default function CatalogControls({ products, initialCategory }: { products: WCProduct[]; initialCategory: string }) {
  const categoryIsLocation = locations.some((location) => location.slug === initialCategory && location.slug !== "all");
  const [category, setCategory] = useState(categoryIsLocation || !categories.some((item) => item.slug === initialCategory) ? "all" : initialCategory);
  const [location, setLocation] = useState(categoryIsLocation ? initialCategory : "all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recommended");
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearch(params.get("q") || "");
  }, []);

  const visible = useMemo(() => {
    const searchTerm = normalize(search.trim());
    const filtered = products.filter((product) => {
      const productCategories = product.categories || [];
      const searchable = normalize([product.name, ...productCategories.flatMap((item) => [item.name, item.slug])].map(decodeHtmlEntities).join(" "));
      const matchesCategory = matchesProductCategory(product, category);
      const matchesLocation = location === "all" || productCategories.some((item) => item.slug === location);
      const matchesAvailability = !availableOnly || product.is_in_stock;
      return matchesCategory && matchesLocation && matchesAvailability && (!searchTerm || searchable.includes(searchTerm));
    });

    if (sort === "name") filtered.sort((a, b) => decodeHtmlEntities(a.name).localeCompare(decodeHtmlEntities(b.name), "fr"));
    if (sort === "price-low") filtered.sort((a, b) => amount(a) - amount(b));
    if (sort === "price-high") filtered.sort((a, b) => amount(b) - amount(a));
    return filtered;
  }, [products, category, location, search, sort, availableOnly]);

  return <>
    <div className="catalog-category-row" aria-label="Filtrer par collection">
      {categories.map((item) => {
        const count = products.filter((product) => matchesProductCategory(product, item.slug)).length;
        return <button className="catalog-category-pill" type="button" key={item.slug} aria-pressed={category === item.slug} onClick={() => { setCategory(item.slug); setLocation("all"); }}>
          {item.name}<span>{count}</span>
        </button>;
      })}
    </div>
    <div className="catalog-tools">
      <label className="catalog-search"><span className="catalog-search-icon" aria-hidden="true">⌕</span><input id="catalog-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une pièce" aria-label="Rechercher un bijou" /></label>
      <label className="catalog-location">Emplacement<select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Filtrer par emplacement de piercing">
        {locations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
      </select></label>
      <label className="catalog-sort">Trier par<select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Trier les produits">
        <option value="recommended">Recommandés</option><option value="name">Nom, A à Z</option><option value="price-low">Prix croissant</option><option value="price-high">Prix décroissant</option>
      </select></label>
      <label className="catalog-availability"><input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} /><span>En stock</span></label>
    </div>
    <div className="catalog-results-line"><span>{visible.length} {visible.length > 1 ? "pièces" : "pièce"}</span><span>Prix en MAD</span></div>
    {visible.length ? <div className="product-grid listing-grid">{visible.map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div> : <div className="catalog-empty"><strong>Aucune pièce ne correspond à cette recherche.</strong><span>Essayez un autre nom ou retirez un filtre.</span><button type="button" onClick={() => { setCategory("all"); setLocation("all"); setSearch(""); setAvailableOnly(false); }}>Effacer les filtres</button></div>}
  </>;
}
