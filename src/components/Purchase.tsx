"use client";
import { useState, useRef, useEffect } from "react";
import { Minus, Plus } from "lucide-react";
import { summary, useCart } from "@/stores/cartStore";
import type { Product } from "@/types/product";
export function Badge() {
  const count = useCart((s) => summary(s.items).count);
  return (
    <span
      aria-live="polite"
      className="min-w-6 rounded-full bg-white px-1 text-center text-sm text-navy"
    >
      {count}
    </span>
  );
}
export function Quantity({
  value,
  max,
  change,
  title,
}: {
  value: number;
  max: number;
  change: (n: number) => void;
  title: string;
}) {
  return (
    <div
      role="group"
      aria-label={title + " quantity"}
      className="inline-flex items-center rounded-lg border border-slate-300"
    >
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        className="p-3 enabled:hover:text-brand disabled:text-gray-400"
        onClick={() => change(value - 1)}
      >
        <Minus size={16} />
      </button>
      <output className="w-8 text-center">{value}</output>
      <button
        aria-label="Increase quantity"
        disabled={value >= max}
        className="p-3 enabled:hover:text-brand disabled:text-gray-400"
        onClick={() => change(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function Purchase({
  product,
  detail = false,
}: {
  product: Product;
  detail?: boolean;
}) {
  const remaining = product.stock - useCart((s) => s.items[product.id] ?? 0);
  const [requested, change] = useState(1);
  const [added, feedback] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const value = Math.min(remaining, requested);
  function add() {
    useCart.getState().addItem(product, value);
    change(1);
    feedback(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => feedback(false), 1200);
  }
  return (
    <>
      {detail && remaining > 0 && (
        <div>
          <Quantity
            value={value}
            max={remaining}
            change={change}
            title={product.title}
          />
        </div>
      )}
      <button
        className="btn w-full"
        disabled={!remaining}
        onClick={add}
        aria-live="polite"
      >
        {added
          ? "Added ✓"
          : remaining
            ? "Add to Cart"
            : product.stock
              ? "All in cart"
              : "Sold out"}
      </button>
    </>
  );
}
