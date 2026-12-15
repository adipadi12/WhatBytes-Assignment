"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import { filterProducts, readFilters, limit, options } from "@/lib/filters";
import { updateFilters } from "@/lib/navigation";
import { ProductGrid } from "./ProductGrid";
import styles from "./ProductGrid.module.css";
const clear = () =>
  updateFilters({ category: "", brand: "", price: "", search: "" });
function Choices({
  field,
  selected,
}: {
  field: "category" | "brand";
  selected: string[];
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-lg capitalize">{field}</legend>
      {["All", ...options(products, field)].map((value) => {
        const checked =
          value === "All" ? !selected.length : selected.includes(value);
        const next =
          value === "All"
            ? []
            : checked
              ? selected.filter((v) => v !== value)
              : [...selected, value];
        return (
          <label key={value} className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              className="size-4 appearance-none rounded-full border border-current checked:border-[3px] "
              checked={checked}
              onChange={() =>
                updateFilters({ [field]: next.join(",").toLowerCase() })
              }
            />
            {value}
          </label>
        );
      })}
    </fieldset>
  );
}
function Price({ min, max }: { min: number; max: number }) {
  function set(a: number, b: number) {
    updateFilters({ price: a === 0 && b === limit ? "" : a + "-" + b }, true);
  }
  return (
    <fieldset className="mt-6">
      <legend className="text-lg">Price</legend>
      <div className="relative my-2 flex h-6 items-center">
        <div className="h-1 w-full rounded bg-blue-300" />
        <input
          aria-label="Minimum price"
          className="range"
          style={{ zIndex: min === limit ? 2 : 0 }}
          type="range"
          min={0}
          max={limit}
          value={min}
          onChange={(e) => set(Math.min(+e.target.value, max), max)}
        />
        <input
          aria-label="Maximum price"
          className="range"
          type="range"
          min={0}
          max={limit}
          value={max}
          onChange={(e) => set(min, Math.max(min, +e.target.value))}
        />
      </div>
      <output className="flex justify-between">
        <span>{min}</span>
        <span>{max}</span>
      </output>
    </fieldset>
  );
}
export function Catalog() {
  const filters = readFilters(useSearchParams(), products);
  const results = filterProducts(products, filters);
  const [open, toggle] = useState(false);
  return (
    <div className={`${styles.catalog} grid items-start gap-6 md:grid-cols-[max(10rem,27%)_1fr] lg:gap-9`}>
      <aside>
        <button
          className="btn w-full gap-2 md:hidden"
          aria-expanded={open}
          aria-controls="filters"
          onClick={() => toggle(!open)}
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>
        <div
          id="filters"
          className={`${open ? "grid" : "hidden"} mt-4 gap-6 md:mt-0 md:grid`}
        >
          <div className="panel bg-brand text-white lg:p-7">
            <h2 className="mb-4 text-2xl">Filters</h2>
            <Choices field="category" selected={filters.category} />
            <Price {...filters} />
          </div>
          <div className="panel lg:p-7 [&_input:checked]:border-brand">
            <Choices field="brand" selected={filters.brand} />
            <button
              className="mt-5 font-semibold text-brand hover:underline"
              onClick={clear}
            >
              Clear all filters
            </button>
          </div>
        </div>
      </aside>
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h1>Product Listing</h1>
          <span role="status" className="text-sm text-slate-600">
            {results.length} results
          </span>
        </div>
        {results.length ? (
          <ProductGrid items={results} />
        ) : (
          <div className="panel text-center">
            <h2 className="my-5 text-xl">No products match your filters</h2>
            <button className="btn" onClick={clear}>
              Show all products
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
