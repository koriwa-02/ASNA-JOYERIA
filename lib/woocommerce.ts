export const STORE_API = (process.env.WC_STORE_API_URL || "https://asnajoyeria.com/wp-json/wc/store/v1").replace(/\/$/, "");
const MEDIA_ORIGIN = process.env.WC_MEDIA_ORIGIN?.replace(/\/$/, "");

export function rewriteMedia<T>(value: T): T {
  if (!MEDIA_ORIGIN || !value || typeof value !== "object") return value;
  const rewrite = (url: unknown) => {
    if (typeof url !== "string") return url;
    try {
      const parsed = new URL(url);
      if (["asnajoyeria.com", "www.asnajoyeria.com"].includes(parsed.hostname) && parsed.pathname.startsWith("/wp-content/uploads/")) return `${MEDIA_ORIGIN}${parsed.pathname}${parsed.search}`;
    } catch { /* keep malformed source untouched */ }
    return url;
  };
  const walk = (item: any): any => Array.isArray(item) ? item.map(walk) : item && typeof item === "object" ? Object.fromEntries(Object.entries(item).map(([key, child]) => [key, key === "src" || key === "thumbnail" ? rewrite(child) : walk(child)])) : item;
  return walk(value) as T;
}

export type WCImage = { id?: number; src: string; thumbnail?: string; alt?: string; name?: string };
export type WCProduct = {
  id: number; name: string; slug: string; permalink?: string; description?: string; short_description?: string;
  prices: { price: string; regular_price?: string; sale_price?: string; currency_code: string; currency_symbol: string; currency_minor_unit: number; price_range?: { min_price: string; max_price: string } };
  images: WCImage[]; categories?: { id: number; name: string; slug: string }[]; attributes?: { name: string; taxonomy?: string; has_variations?: boolean }[]; is_purchasable: boolean; is_in_stock: boolean;
  has_options?: boolean; variations?: { id: number; attributes: { name: string; value: string }[]; is_in_stock?: boolean; is_purchasable?: boolean }[];
};

export async function getProducts(query = ""): Promise<WCProduct[]> {
  try {
    const response = await fetch(`${STORE_API}/products?per_page=100${query}`, { next: { revalidate: 60 } });
    if (!response.ok) return [];
    const data = rewriteMedia(await response.json());
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

export async function getProductBySlug(slug: string): Promise<WCProduct | undefined> {
  const products = await getProducts(`&slug=${encodeURIComponent(slug)}`);
  const product = products[0];
  if (!product || !product.has_options) return product;
  try {
    const response = await fetch(`${STORE_API}/products/${product.id}/variations?per_page=100`, { next: { revalidate: 60 } });
    if (response.ok) product.variations = await response.json();
  } catch { /* The product remains viewable; variation purchase stays disabled when options are missing. */ }
  return product;
}

