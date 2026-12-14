"use client";
import Form from "next/form";
import { Search } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { updateFilters } from "@/lib/navigation";
export function SearchBar() {
  const path = usePathname(),
    params = useSearchParams();
  const input = useRef<HTMLInputElement>(null);
  const value = params.get("search") ?? "";
  useEffect(() => {
    if (input.current) input.current.value = value;
  }, [value, path]);
  return (
    <Form
      action="/"
      role="search"
      onSubmit={(event) => {
        if (path === "/") event.preventDefault();
      }}
      className="order-last flex w-full items-center gap-3 rounded-lg border border-blue-300 px-4 py-3 md:order-none md:w-[44%]"
    >
      <Search size={20} />
      <input
        ref={input}
        defaultValue={value}
        name="search"
        type="search"
        aria-label="Search products"
        placeholder="Search for products..."
        className="min-w-0 flex-1 placeholder:text-white"
        onChange={(e) => {
          if (path === "/") updateFilters({ search: e.target.value }, true);
        }}
      />
    </Form>
  );
}
