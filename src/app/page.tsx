import { Suspense } from "react";
import { Catalog } from "@/components/Catalog";
export default function Home() {
  return (
    <Suspense fallback={<h1>Product Listing</h1>}>
      <Catalog />
    </Suspense>
  );
}
