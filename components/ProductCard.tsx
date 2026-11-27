import Link from "next/link";
import type { WCProduct } from "@/lib/woocommerce";
import { decodeHtmlEntities, formatPrice } from "@/lib/text";
export default function ProductCard({ product, index = 0, categoryLabel }: { product: WCProduct; index?: number; categoryLabel?: string }) {
  const image = product.images?.[0];
  const name = decodeHtmlEntities(product.name);
  const creoleCategory = product.categories?.find((category) => `${category.slug} ${category.name}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").includes("creole"));
  const material = product.categories?.find((category) => ["or-14k", "argent-trempe-or", "boucle"].includes(category.slug));
  const label = categoryLabel || creoleCategory?.name || (name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").includes("creole") ? "Créoles" : material?.name || product.categories?.[0]?.name || "ASNA JOYERIA");
  return <article className="product-card">
    <Link className={`product-image image-tone-${index % 4}`} href={`/products/${product.slug}`}>
      {image ? <img src={image.src} alt={decodeHtmlEntities(image.alt || name)} loading={index > 3 ? "lazy" : "eager"}/> : <span className="image-missing">Image produit<br/>à renseigner dans WooCommerce</span>}
      {product.is_in_stock ? null : <span className="sold-out">Épuisé</span>}
      <span className="product-arrow">↗</span>
    </Link>
    <div className="product-info"><Link href={`/products/${product.slug}`} className="product-name">{name}</Link><span className="product-price">{formatPrice(product.prices.price, product.prices.currency_code, product.prices.currency_minor_unit)}</span></div>
    <span className="product-category">{label}</span>
  </article>;
}
