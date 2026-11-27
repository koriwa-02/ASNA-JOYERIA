import type { NextRequest } from "next/server";

const STORE_API = (process.env.WC_STORE_API_URL || "https://asnajoyeria.com/wp-json/wc/store/v1").replace(/\/$/, "");

type RouteContext = { params: Promise<{ path: string[] }> };

async function proxyStoreApi(request: NextRequest, { params }: RouteContext) {
  const { path } = await params;
  const endpoint = path.map((part) => encodeURIComponent(part)).join("/");
  const target = new URL(`${STORE_API}/${endpoint}`);
  target.search = request.nextUrl.search;

  const headers = new Headers();
  for (const name of ["content-type", "cart-token", "nonce", "x-wc-store-api-nonce"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const method = request.method.toUpperCase();
  const body = method === "GET" || method === "HEAD" ? undefined : await request.arrayBuffer();
  const upstream = await fetch(target, {
    method,
    headers,
    body,
    cache: "no-store",
  });

  const responseHeaders = new Headers({ "Cache-Control": "no-store" });
  for (const name of ["content-type", "cart-token", "nonce", "x-wc-store-api-nonce"]) {
    const value = upstream.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxyStoreApi;
export const POST = proxyStoreApi;
export const PATCH = proxyStoreApi;
export const DELETE = proxyStoreApi;
