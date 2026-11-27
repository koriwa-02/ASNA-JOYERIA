import type { WCProduct } from "@/lib/woocommerce";
import { decodeHtmlEntities } from "@/lib/text";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr");
}

export function matchesProductCategory(product: WCProduct, slug: string) {
  if (slug === "all") return true;

  const productCategories = product.categories || [];
  if (["boucle", "piercing", "creoles"].includes(slug)) {
    const searchable = normalize([
      product.name,
      ...productCategories.flatMap((category) => [category.name, category.slug]),
    ].map(decodeHtmlEntities).join(" "));
    const term = slug === "creoles" ? "creole" : slug;
    return searchable.includes(term);
  }

  return productCategories.some((category) => category.slug === slug);
}
