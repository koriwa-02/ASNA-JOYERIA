// The browser talks to our same-origin Next.js route handler. That handler
// forwards requests to WooCommerce and avoids requiring cross-origin cart CORS.
const STORE_API = "/api/wc";
const CART_TOKEN_KEY = "asna_wc_cart_token";

function readCartToken() {
  return typeof window === "undefined" ? null : window.localStorage.getItem(CART_TOKEN_KEY);
}

function saveCartToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(CART_TOKEN_KEY, token);
  else window.localStorage.removeItem(CART_TOKEN_KEY);
}

async function requestJson<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = readCartToken();
  if (token) headers.set("Cart-Token", token);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  const response = await fetch(`${STORE_API}${path}`, {
    ...init,
    headers,
    credentials: "omit",
    cache: "no-store",
  });
  const nextToken = response.headers.get("Cart-Token");
  if (nextToken) saveCartToken(nextToken);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || data.error || "La demande WooCommerce a échoué.");
  return data as T;
}

export function getStoreCart<T = any>() {
  return requestJson<T>("/cart");
}

const cartActions: Record<string, { endpoint: string; body: (input: Record<string, any>) => object }> = {
  add: { endpoint: "add-item", body: (input) => ({ id: input.product_id || input.id, quantity: input.quantity || 1, ...(Array.isArray(input.variation) ? { variation: input.variation } : {}) }) },
  update: { endpoint: "update-item", body: (input) => ({ key: input.key || input.cart_item_key, quantity: input.quantity }) },
  remove: { endpoint: "remove-item", body: (input) => ({ key: input.key || input.cart_item_key }) },
  shipping: { endpoint: "select-shipping-rate", body: (input) => ({ package_id: input.package_id ?? 0, rate_id: input.rate_id }) },
  address: { endpoint: "update-customer", body: (input) => ({ billing_address: input.billing_address, shipping_address: input.shipping_address || input.billing_address }) },
};

export async function updateStoreCart<T = any>(input: Record<string, any>) {
  const action = cartActions[input.action];
  if (!action) throw new Error("Action du panier inconnue.");
  if (!readCartToken()) await getStoreCart();
  return requestJson<T>(`/cart/${action.endpoint}`, { method: "POST", body: JSON.stringify(action.body(input)) });
}

export async function submitStoreCheckout<T = any>(payload: Record<string, any>) {
  if (!readCartToken()) throw new Error("Votre panier a expiré. Rechargez la page et réessayez.");
  const result = await requestJson<T>("/checkout", {
    method: "POST",
    body: JSON.stringify({
      billing_address: payload.billing_address,
      shipping_address: payload.shipping_address || payload.billing_address,
      payment_method: "cod",
      payment_data: [],
      customer_note: typeof payload.customer_note === "string" ? payload.customer_note : "",
      ...(typeof payload.expected_total === "string" && /^\d+$/.test(payload.expected_total) ? { expected_total: payload.expected_total } : {}),
    }),
  });
  if (Number((result as any)?.order_id || (result as any)?.id) > 0) saveCartToken(null);
  return result;
}

export function clearStoreCartToken() {
  saveCartToken(null);
}
