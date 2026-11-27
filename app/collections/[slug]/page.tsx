import Link from "next/link";
import CatalogControls from "@/components/CatalogControls";
import { getProducts } from "@/lib/woocommerce";
import { decodeHtmlEntities } from "@/lib/text";
import { matchesProductCategory } from "@/lib/product-category";

const collectionTitles: Record<string, string> = {
  all: "Tous les bijoux",
  boucle: "Boucles d’oreille",
  piercing: "Piercings",
  creoles: "Créoles",
  "or-14k": "Or 14 carats",
  "argent-trempe-or": "Argent doré",
  "collection-elegance": "Collection Élégance",
};

const collectionDescriptions: Record<string, string> = {
  all: "Piercings fins, boucles délicates et pièces à porter selon vos envies. Découvrez les créations ASNA JOYERIA.",
  "or-14k": "Une sélection de bijoux en or 14 carats, aux lignes fines et à l’éclat durable.",
  "argent-trempe-or": "Des bijoux en argent trempé dans l’or, imaginés pour ajouter une lumière discrète à vos gestes.",
  piercing: "Des pièces pensées pour accompagner vos piercings, du lobe à l’hélix.",
  boucle: "Des boucles d’oreilles délicates pour composer votre propre éclat.",
  creoles: "Des créoles élégantes et lumineuses, pensées pour accompagner chaque moment.",
  "collection-elegance": "Les lignes singulières de la collection Élégance ASNA JOYERIA.",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ["all", "or-14k", "argent-trempe-or", "piercing", "boucle", "creoles", "collection-elegance"].map((slug) => ({ slug }));
}

export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = await getProducts();
  const category = products.flatMap((product) => product.categories || []).find((item) => item.slug === slug);
  const title = collectionTitles[slug] || decodeHtmlEntities(category?.name || slug.replaceAll("-", " "));
  const categoryProducts = products.filter((product) => matchesProductCategory(product, slug));
  const availableCount = categoryProducts.filter((product) => product.is_in_stock).length;
  const description = collectionDescriptions[slug] || "Explorez les bijoux ASNA JOYERIA et trouvez la pièce qui vous ressemble.";

  return <main className="catalog-page">
    <div className="catalog-breadcrumb"><Link href="/">Accueil</Link><span>/</span> Boutique <span>/</span> {title}</div>
    <header className="catalog-heading">
      <div className="catalog-heading-copy"><span className="home-overline">ASNA JOYERIA <i>·</i> LA COLLECTION</span><h1>{title === "Tous les bijoux" ? <>L’éclat<br/><em>à votre façon.</em></> : title}</h1><p>{description}</p></div>
      <div className="catalog-heading-aside"><span>{categoryProducts.length} RÉFÉRENCES</span><span>{availableCount} DISPONIBLES</span><span>OR 14K · ARGENT DORÉ</span></div>
    </header>
    <section className="catalog-content" aria-label="Catalogue de bijoux">
      <CatalogControls key={slug} products={products} initialCategory={slug}/>
    </section>
  </main>;
}
