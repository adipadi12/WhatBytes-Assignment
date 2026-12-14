import { Purchase } from "@/components/Purchase";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { products } from "@/data/products";
import { money } from "@/lib/currency";
import { Gallery } from "@/components/Gallery";
type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => products.map(({ id }) => ({ id }));
async function lookup({ params }: Props) {
  const { id } = await params;
  return products.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, description } = await lookup(props);
  return { title, description };
}
export default async function Details(props: Props) {
  const product = await lookup(props);
  const {
    title,
    price,
    rating,
    reviewCount,
    description,
    category,
    brand,
    stock,
  } = product;
  return (
    <>
      <Link className="text-brand hover:underline" href="/">
        ← Back to products
      </Link>
      <article className="panel mt-5 grid items-center gap-7 md:grid-cols-2 lg:p-12">
        <Gallery {...product} />
        <div className="space-y-5">
          <h1>{title}</h1>
          <p className="text-2xl font-semibold">{money(price)}</p>
          <div className="flex flex-wrap items-center gap-1 text-ink">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={18}
                fill="currentColor"
                className={i <= Math.round(rating) ? "" : "text-slate-300"}
              />
            ))}{" "}
            {rating} ({reviewCount} reviews)
          </div>
          <p>{description}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt>Category</dt>
            <dd>{category}</dd>
            <dt>Brand</dt>
            <dd>{brand}</dd>
          </dl>
          <p className="font-semibold">
            {stock ? stock + " in stock" : "Sold out"}
          </p>
          <Purchase product={product} detail />
        </div>
      </article>
    </>
  );
}
