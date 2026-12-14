import type { Product } from "../types/product";
export const limit = 1000;
export function options(items: Product[], field: "category" | "brand") {
  const values = [...new Set(items.map((p) => p[field]))];
  return field === "category"
    ? values.sort(
        (a, b) => Number(b === "Electronics") - Number(a === "Electronics"),
      )
    : values.sort();
}
export function readFilters(
  params: Pick<URLSearchParams, "get">,
  items: Product[],
) {
  function selected(field: "category" | "brand") {
    const values = params.get(field)?.toLowerCase().split(",");
    return options(items, field).filter((v) =>
      values?.includes(v.toLowerCase()),
    );
  }
  const match = /^(\d{1,4})-(\d{1,4})$/.exec(params.get("price") ?? "");
  const low = Number(match?.[1]),
    high = Number(match?.[2]);
  const valid = low <= high && high <= limit;
  return {
    category: selected("category"),
    brand: selected("brand"),
    min: valid ? low : 0,
    max: valid ? high : limit,
    search: params.get("search")?.trim().toLowerCase() ?? "",
  };
}
export function filterProducts(
  items: Product[],
  f: ReturnType<typeof readFilters>,
) {
  return items.filter(
    (p) =>
      (!f.category.length || f.category.includes(p.category)) &&
      (!f.brand.length || f.brand.includes(p.brand)) &&
      p.price >= f.min &&
      p.price <= f.max &&
      [p.title, p.category, p.brand].some((value) =>
        value.toLowerCase().includes(f.search),
      ),
  );
}
