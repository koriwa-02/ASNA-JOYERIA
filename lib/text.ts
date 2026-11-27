export function decodeHtmlEntities(value: string) {
  const named: Record<string, string> = { amp: "&", apos: "'", gt: ">", lt: "<", nbsp: " ", quot: '"', rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—" };
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (code[0] === "#") {
      const number = code[1]?.toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      try { return Number.isFinite(number) ? String.fromCodePoint(number) : entity; } catch { return entity; }
    }
    return named[code.toLowerCase()] ?? entity;
  });
}

export function formatPrice(value?: string, currency = "MAD", minor = 2) {
  if (value == null || value === "") return "";
  const amount = Number(value) / 10 ** minor;
  if (!Number.isFinite(amount)) return "";
  return new Intl.NumberFormat("fr-MA", { style: "currency", currency, maximumFractionDigits: minor }).format(amount);
}
