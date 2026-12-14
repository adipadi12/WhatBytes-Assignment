import Link from "next/link";
import { CircleUserRound, ShoppingCart, Search } from "lucide-react";
export function Header() {
  return (
    <header className="bg-brand text-white">
      <div className="wrap flex flex-wrap items-center gap-4 py-5 md:gap-6 md:py-6">
        <Link href="/" className="mr-auto text-4xl font-bold tracking-tight">
          Logo
        </Link>
        <form
          action="/"
          role="search"
          className="order-last flex w-full items-center gap-3 rounded-lg border border-blue-300 px-4 py-3 md:order-none md:w-[46%]"
        >
          <Search size={20} />
          <input
            name="search"
            type="search"
            aria-label="Search products"
            placeholder="Search for products..."
            className="min-w-0 flex-1 placeholder:text-white"
          />
        </form>
        <Link
          href="/cart"
          className="flex items-center gap-2 rounded-lg bg-navy px-4 py-3 font-semibold hover:bg-slate-950 md:px-6"
        >
          <ShoppingCart size={19} />
          Cart
        </Link>
        <CircleUserRound size={30} aria-hidden />
      </div>
    </header>
  );
}
