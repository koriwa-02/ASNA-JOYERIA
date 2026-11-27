import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assetUrl } from "@/lib/asset-url";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/woocommerce";
import { matchesProductCategory } from "@/lib/product-category";

const categoryPages = {
  "boucles-d-oreilles": {
    filter: "boucle",
    title: "Boucles d’oreille",
    eyebrow: "LE GESTE QUI ILLUMINE",
    description: "Des lignes délicates et des détails lumineux, imaginés pour accompagner chaque jour.",
    image: assetUrl("/images/asna-hero-model.jpg"),
    position: "center 42%",
    number: "01",
  },
  piercings: {
    filter: "piercing",
    title: "Piercings",
    eyebrow: "À VOTRE RYTHME",
    description: "Des pièces singulières à porter près de soi, du lobe à l’hélix.",
    image: assetUrl("/images/asna-hero-single-earring.jpg"),
    position: "center 56%",
    number: "02",
  },
  creoles: {
    filter: "creoles",
    title: "Créoles",
    eyebrow: "UN ÉCLAT INTEMPOREL",
    description: "Des créoles délicates qui captent la lumière et signent votre allure.",
    image: assetUrl("/images/asna-category-creoles.jpg"),
    position: "center 48%",
    number: "03",
  },
} as const;

type CategorySlug = keyof typeof categoryPages;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryPages).map((slug) => ({ slug }));
}

function isCategorySlug(slug: string): slug is CategorySlug {
  return slug in categoryPages;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isCategorySlug(slug)) return {};
  const { title, description } = categoryPages[slug];
  return { title: `${title} — ASNA JOYERIA`, description };
}

export default async function CategoryLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isCategorySlug(slug)) return notFound();

  const category = categoryPages[slug];
  const products = (await getProducts()).filter((product) => matchesProductCategory(product, category.filter));

  return <main className="category-landing">
    <div className="category-landing-breadcrumb"><Link href="/">Accueil</Link><span>/</span> Catégories <span>/</span> {category.title}</div>
    <section className="category-landing-hero" aria-labelledby="category-landing-title">
      <img src={category.image} alt="" style={{ objectPosition: category.position }} />
      <div className="category-landing-shade" />
      <div className="category-landing-copy">
        <span>{category.eyebrow} <i>·</i> ASNA JOYERIA</span>
        <h1 id="category-landing-title">{category.title}</h1>
        <p>{category.description}</p>
        <a href="#category-products">DÉCOUVRIR LES PIÈCES <i>↗</i></a>
      </div>
      <span className="category-landing-index">{category.number} <i>/ 03</i></span>
    </section>
    <section className="category-landing-products" id="category-products" aria-labelledby="category-products-title">
      <header className="category-landing-products-heading">
        <div><span>LA SÉLECTION ASNA</span><h2 id="category-products-title">À porter <em>près de soi.</em></h2></div>
        <span>{products.length} {products.length === 1 ? "PIÈCE" : "PIÈCES"}</span>
      </header>
      {products.length ? <div className="product-grid category-landing-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} categoryLabel={category.title}/>)}</div> : <div className="category-landing-empty"><strong>La sélection arrive bientôt.</strong><Link href="/collections/all">Découvrir tout le catalogue ↗</Link></div>}
    </section>
  </main>;
}
