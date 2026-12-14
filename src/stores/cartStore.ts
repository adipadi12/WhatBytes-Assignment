import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products } from "../data/products.ts";
import type { Product } from "../types/product";
type Items = Record<string, number>;
interface Cart {
  items: Items;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}
function valid(quantity: number) {
  return Number.isSafeInteger(quantity) && quantity > 0;
}
export function cartLines(items: Items) {
  return products
    .filter((p) => valid(items[p.id]))
    .map((product) => {
      const quantity = Math.min(items[product.id], product.stock);
      return { product, quantity, total: product.price * quantity };
    });
}
export function summary(items: Items) {
  const lines = cartLines(items);
  return {
    lines,
    unique: lines.length,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.total, 0),
  };
}
export const useCart = create<Cart>()(
  persist(
    (set, get) => ({
      items: {},
      addItem: (product, quantity = 1) => {
        if (valid(quantity))
          get().updateQuantity(
            product.id,
            (get().items[product.id] ?? 0) + quantity,
          );
      },
      updateQuantity: (id, quantity) => {
        const product = products.find((p) => p.id === id);
        if (product?.stock && valid(quantity))
          set((state) => ({
            items: { ...state.items, [id]: Math.min(quantity, product.stock) },
          }));
      },
      removeItem: (id) =>
        set((state) => {
          const items = { ...state.items };
          delete items[id];
          return { items };
        }),
      clearCart: () => set({ items: {} }),
    }),
    {
      name: "whatbytes-cart",
      partialize: ({ items }) => ({ items }),
      merge: (saved, current) => {
        const items = (saved as { items?: Items } | undefined)?.items ?? {};
        return {
          ...current,
          items: Object.fromEntries(
            cartLines(items)
              .filter((line) => line.quantity)
              .map(({ product, quantity }) => [product.id, quantity]),
          ),
        };
      },
    },
  ),
);
