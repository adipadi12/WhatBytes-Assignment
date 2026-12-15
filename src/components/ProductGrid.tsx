import { Star } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/types/product";
import { money } from "@/lib/currency";
import { Photo } from "./Photo";
import { Purchase } from "./Purchase";
import styles from "./ProductGrid.module.css";

function ProductSummary({ product }: { product: Product }) {
  return (
    <aside
      className={`${styles.summary} space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-lg`}
    >
      <div>
        <h3 className="text-lg font-semibold leading-tight text-ink">
          {product.title}
        </h3>
        <p className="mt-1 text-lg font-semibold">{money(product.price)}</p>
      </div>
      <div className="flex items-center gap-1 font-semibold text-brand">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={16}
            fill="currentColor"
            className={i <= Math.round(product.rating) ? "" : "text-slate-300"}
          />
        ))}
        <span className="ml-1">{product.rating} / 5</span>
      </div>
      <p>{product.description}</p>
      <p>
        <strong>Category</strong> {product.category}
      </p>
    </aside>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className={`${styles.grid} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((product) => (
        <article
          key={product.id}
          className={`${styles.card} flex flex-col rounded-md bg-white p-4`}
        >
          <Link
            href={`/product/${product.id}`}
            className="flex-1 hover:text-brand"
          >
            <div className="mb-2 h-52 lg:h-[clamp(155px,15vw,212px)]">
              <Photo src={product.images[0]} title={product.title} />
            </div>
            <h2 className="text-lg leading-tight">{product.title}</h2>
          </Link>
          <p className="mb-2 mt-1 text-xl font-semibold">
            {money(product.price)}
          </p>
          <Purchase product={product} />
          <ProductSummary product={product} />
        </article>
      ))}
    </div>
  );
}
