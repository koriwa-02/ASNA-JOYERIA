import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import { getProductBySlug, getProducts } from "@/lib/woocommerce";
import { decodeHtmlEntities, formatPrice } from "@/lib/text";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const product = await getProductBySlug(slug); if (!product) return notFound();
  const price = formatPrice(product.prices.price, product.prices.currency_code, product.prices.currency_minor_unit);
  const variations = product.variations || [];
  const productName = decodeHtmlEntities(product.name);
  return <main className="page-shell product-page"><div className="breadcrumbs"><Link href="/">Accueil</Link><span>/</span><Link href="/collections/all">Collections</Link><span>/</span>{productName}</div><div className="product-detail"><div className="product-gallery">{(product.images || []).map((image, index) => <div className="gallery-frame" key={image.id || index}><img src={image.src} alt={decodeHtmlEntities(image.alt || productName)}/></div>)}{!product.images?.length && <div className="gallery-frame image-missing">Image produit à renseigner dans WooCommerce</div>}</div><div className="product-detail-copy"><span className="eyebrow">{product.categories?.[0]?.name || "ASNA JOYERIA"}</span><h1>{productName}</h1><div className="detail-price">{price}</div>{product.short_description && <div className="product-description" dangerouslySetInnerHTML={{ __html: product.short_description }}/>}<AddToCart productId={product.id} inStock={product.is_in_stock && product.is_purchasable} variations={variations} requiresVariations={product.has_options} productAttributes={product.attributes || []}/><p className="shipping-note">Livraison calculée dans votre panier selon votre adresse.</p><details><summary>Détails du bijou</summary><div className="product-description" dangerouslySetInnerHTML={{ __html: product.description || "" }}/></details><details><summary>Livraison & retours</summary><p>Les options de livraison disponibles et leur tarif seront calculés par WooCommerce dans votre panier.</p></details></div></div></main>;
}
