import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import HeroProductCarousel from "@/components/HeroProductCarousel";
import HeroImageCarousel from "@/components/HeroImageCarousel";
import ScrollReveals from "@/components/ScrollReveals";
import { getProducts, type WCProduct } from "@/lib/woocommerce";
import { assetUrl } from "@/lib/asset-url";

const featuredSlugs = ["minimalist", "glow", "soft", "lotus-with-dangle"];

export default async function Home() {
  const products = await getProducts();
  const feature = featuredSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is WCProduct => Boolean(product?.is_in_stock))
    .slice(0, 4);
  const categoryPanels = [
    { title: "Boucles d’oreille", href: "/categories/boucles-d-oreilles", image: assetUrl("/images/asna-hero-model.jpg") },
    { title: "Piercings", href: "/categories/piercings", image: assetUrl("/images/asna-hero-single-earring.jpg") },
    { title: "Créoles", href: "/categories/creoles", image: assetUrl("/images/asna-category-creoles.jpg") },
  ];

  return <main className="home-editorial">
    <ScrollReveals />
    <section className="home-hero">
      <div className="home-hero-media">
        <HeroImageCarousel />
        <div className="home-hero-photo-overlay" aria-hidden="true" />
        <div className="home-hero-image-label"><span>ASNA JOYERIA <i>·</i> DEPUIS 2022</span><span>COLLECTION / 01</span></div>
        <div className="home-hero-photo-copy">
          <span>PIÈCES CHOISIES, GESTES SINGULIERS</span>
          <h1>Un éclat<br/><em>tout près de soi.</em></h1>
          <Link className="home-hero-shop" href="/collections/all">DÉCOUVRIR LA COLLECTION <i>↗</i></Link>
        </div>
      </div>
      <div className="home-hero-copy"><HeroProductCarousel products={products}/></div>
    </section>

    <section className="home-featured" aria-labelledby="home-featured-title">
      <div className="home-section-heading home-featured-heading" data-reveal>
        <div><span className="home-overline">LES INCONTOURNABLES</span><h2 id="home-featured-title">Best Sellers</h2><p>Les pièces à découvrir</p></div>
        <Link href="/collections/all" className="home-secondary-link">TOUT LE CATALOGUE <span>↗</span></Link>
      </div>
      {feature.length ? <div className="product-grid home-featured-grid" data-reveal>{feature.map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div> : <div className="home-products-empty" data-reveal>La collection revient bientôt. <Link href="/collections/all">Voir tout le catalogue ↗</Link></div>}
    </section>

    <section className="home-categories" aria-label="Nos catégories">
      <header className="home-categories-heading" data-reveal>
        <span className="home-overline">À DÉCOUVRIR</span>
        <h2>Nos catégories</h2>
      </header>
      <div className="home-category-panels">
        {categoryPanels.map((category, index) => <Link href={category.href} className="home-category-panel" key={category.title} aria-label={`Découvrir ${category.title}`} data-reveal>
          <span className="home-category-panel-image" aria-hidden="true">
            <img src={category.image} alt="" loading="lazy" />
            <span className="home-category-shade" />
            <span className="home-category-title">{category.title}</span>
          </span>
          <span className="home-category-number" aria-hidden="true">0{index + 1}</span>
        </Link>)}
      </div>
    </section>

    <section className="home-story" id="maison">
      <header className="home-story-heading" data-reveal>
        <span className="home-overline">NOTRE HISTOIRE</span>
        <h2>L’histoire <em>ASNA</em></h2>
      </header>
      <div className="home-story-content">
        <div className="home-story-photo" data-reveal>
          <img src={assetUrl("/images/asna-campaign-hero.jpg")} alt="Deux modèles ASNA dans une photographie de campagne en noir et blanc" loading="lazy" />
          <img className="home-story-signature" src={assetUrl("/images/asna-founder-signature.png")} alt="Signature d’Asna" loading="lazy" />
        </div>
        <div className="home-story-main" data-reveal>
          <span className="home-overline">UNE HISTOIRE NÉE EN 2022</span>
          <h3>De l’argent doré<br/>à l’or 14 carats.</h3>
          <p>La marque ASNA JOYERIA est née en 2022.</p>
          <p>Sa créatrice réalisait des boucles et piercings en argent trempé dans l’or. Ses pièces délicates, alliant simplicité et éclat doré, ont rapidement conquis les amateurs de bijoux raffinés.</p>
          <p>Au fil des années, la marque s’est développée et a dévoilé une collection en or 14 carats, incarnant une nouvelle ère de luxe. Chaque bijoux, plus précieux et toujours aussi fin, reflète l’évolution de ASNA JOYERIA : un voyage du charme discret de l’argent vers la splendeur intemporelle de l’or pur.</p>
          <Link href="/collections/all" className="home-primary-link">TROUVER VOTRE PIÈCE <span>↗</span></Link>
        </div>
      </div>
    </section>

    <section className="home-visit" aria-labelledby="home-visit-title">
      <header className="home-visit-heading" data-reveal>
        <span className="home-overline">À VOTRE RENCONTRE</span>
        <h2 id="home-visit-title">Venez nous rendre visite.</h2>
      </header>
      <div className="home-visit-grid">
        <article className="home-visit-card" data-reveal>
          <div className="home-visit-visual home-visit-visual-shop">
            <img src={assetUrl("/images/asna-boutique.jpg")} alt="La boutique ASNA JOYERIA et sa vitrine" loading="lazy" />
          </div>
          <div className="home-visit-copy">
            <span className="home-overline">LA MAISON ASNA</span>
            <h3>Notre boutique</h3>
            <p>Découvrez l’univers ASNA et nos créations de près.</p>
            <a href="mailto:bonjour@asnajoyeria.com" className="home-visit-link">NOUS RENDRE VISITE <span>↗</span></a>
          </div>
        </article>
        <article className="home-visit-card" data-reveal>
          <div className="home-visit-visual home-visit-visual-piercing">
            <img src={assetUrl("/images/asna-piercing-room.jpg")} alt="L’espace de soin dédié au piercing chez ASNA" loading="lazy" />
          </div>
          <div className="home-visit-copy">
            <span className="home-overline">LE GESTE ASNA</span>
            <h3>Votre piercing</h3>
            <p>Un espace dédié pour choisir et réaliser votre piercing.</p>
            <a href="mailto:bonjour@asnajoyeria.com?subject=Piercing%20ASNA" className="home-visit-link">EN SAVOIR PLUS <span>↗</span></a>
          </div>
        </article>
      </div>
    </section>

    <section className="home-last-call">
      <span className="home-overline" data-reveal>VOTRE PROCHAINE PIÈCE PRÉFÉRÉE</span>
      <h2 data-reveal>Un détail.<br/><em>Votre signature.</em></h2>
      <Link href="/collections/all" className="home-primary-link" data-reveal>PARCOURIR LA COLLECTION <span>↗</span></Link>
    </section>
  </main>;
}
