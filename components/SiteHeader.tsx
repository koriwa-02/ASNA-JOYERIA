"use client";

import Link from "next/link";
import { assetUrl } from "@/lib/asset-url";
import { useEffect, useRef, useState, type FormEvent } from "react";

export default function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    window.location.href = `${basePath}/collections/all/${term ? `?q=${encodeURIComponent(term)}` : ""}#catalog-search`;
    setSearchOpen(false);
  }

  return <header className="site-header">
    <Link href="/collections/all" className="mobile-shop">Boutique</Link>
    <nav className="nav-left" aria-label="Navigation principale">
      <Link href="/collections/all">Boutique</Link><Link href="/collections/or-14k">Or 18K</Link><Link href="/#maison">La maison</Link>
    </nav>
    <Link className="wordmark" href="/" aria-label="ASNA JOYERIA, accueil"><img src={assetUrl("/images/asna-monogram.png")} alt="Monogramme ASNA JOYERIA" /></Link>
    <nav className="nav-right" aria-label="Recherche et panier">
      <button className="nav-search" type="button" aria-expanded={searchOpen} aria-controls="site-search-panel" onClick={() => setSearchOpen((open) => !open)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4 4"/></svg>Rechercher
      </button>
      <Link href="/cart" className="bag-link">Panier <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 8h15l-1.2 12h-12.6L4.5 8Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg></Link>
    </nav>
    {searchOpen && <div className="site-search-panel" id="site-search-panel">
      <form role="search" onSubmit={submitSearch}>
        <label htmlFor="site-search-input">Rechercher une pièce</label>
        <div className="site-search-field">
          <input ref={searchInput} id="site-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nom du bijou…" />
          <button type="submit">Rechercher <span aria-hidden="true">↗</span></button>
        </div>
      </form>
    </div>}
  </header>;
}
