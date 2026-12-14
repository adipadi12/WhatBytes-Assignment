"use client";
import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2 } from "lucide-react";
import { summary, useCart } from "@/stores/cartStore";
import { money } from "@/lib/currency";
import { Photo } from "./Photo";
import { Quantity } from "./Purchase";
export function Cart() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();
  const { lines, count, subtotal } = summary(items);
  const [demo, show] = useState(false);
  const back = (
    <Link className="btn w-full max-w-xs" href="/">
      Continue shopping
    </Link>
  );
  if (!count)
    return (
      <section className="panel space-y-6 py-16 text-center">
        <ShoppingCart className="mx-auto text-brand" size={48} />
        <h1>Your cart is empty</h1>
        {back}
      </section>
    );
  return (
    <>
      <h1 className="mb-6">Shopping Cart</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          {lines.map(({ product, quantity, total }) => (
            <article
              key={product.id}
              className="panel flex flex-wrap items-center gap-4"
            >
              <Link
                className="flex flex-1 items-center gap-4"
                href={"/product/" + product.id}
              >
                <div className="size-20 shrink-0">
                  <Photo src={product.images[0]} title={product.title} />
                </div>
                <div>
                  <h2 className="hover:text-brand">{product.title}</h2>
                  {money(product.price)} each
                </div>
              </Link>
              <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                <Quantity
                  value={quantity}
                  change={(n) => updateQuantity(product.id, n)}
                  max={product.stock}
                  title={product.title}
                />
                <strong className="min-w-16 text-right">{money(total)}</strong>
                <button
                  aria-label={"Remove " + product.title}
                  onClick={() => removeItem(product.id)}
                  className="p-2 text-red-700 hover:text-red-900"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </article>
          ))}
          <button className="text-brand hover:underline" onClick={clearCart}>
            Clear cart
          </button>
        </section>
        <aside className="panel space-y-4">
          <h2 className="text-xl">Order summary</h2>
          <p className="flex justify-between">
            Subtotal ({count} {count === 1 ? "item" : "items"}){" "}
            <strong>{money(subtotal)}</strong>
          </p>
          <button className="btn w-full" onClick={() => show(true)}>
            Checkout
          </button>
          {demo && (
            <p role="status">
              Demo checkout only. No payment or order was submitted.
            </p>
          )}
          {back}
        </aside>
      </div>
    </>
  );
}
