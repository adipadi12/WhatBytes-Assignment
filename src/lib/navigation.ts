export function updateFilters(
  changes: Partial<Record<"category" | "brand" | "search" | "price", string>>,
  replace = false,
) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href)
    window.history[replace ? "replaceState" : "pushState"](null, "", url);
}
