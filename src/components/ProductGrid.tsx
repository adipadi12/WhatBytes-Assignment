import { Purchase } from "./Purchase";
import Link from "next/link";
import type { Product } from "@/types/product";
import { money } from "@/lib/currency";
import { Photo } from "./Photo";
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((product) => (
        <article
          key={product.id}
          className="flex flex-col rounded-md bg-white p-4"
        >
          <Link
            href={`/product/${product.id}`}
            className="group flex-1 hover:text-brand"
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
        </article>
      ))}
    </div>
  );
}
