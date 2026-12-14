import { Badge } from "./Purchase";
import { Suspense } from "react";
import { SearchBar } from "./Search";
import Link from "next/link";
import { CircleUserRound, ShoppingCart } from "lucide-react";
export function Header() {
  return (
    <header className="bg-brand text-white">
      <div className="wrap flex flex-wrap items-center gap-4 py-5 md:gap-6 md:py-6">
        <Link href="/" className="mr-auto text-4xl font-bold tracking-tight">
          Logo
        </Link>
        <Suspense>
          <SearchBar />
        </Suspense>
        <Link
          href="/cart"
          className="flex items-center gap-2 rounded-lg bg-navy md:ml-auto px-4 py-3 font-semibold hover:bg-slate-950 md:px-6"
        >
          <ShoppingCart size={19} />
          Cart
          <Badge />
        </Link>
        <CircleUserRound size={30} aria-hidden />
      </div>
    </header>
  );
}
