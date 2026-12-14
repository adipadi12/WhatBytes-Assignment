import { products } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
export default function Home() {
  return (
    <>
      <h1 className="mb-5">Product Listing</h1>
      <ProductGrid items={products} />
    </>
  );
}
