import Link from "next/link";
export function Footer() {
  return (
    <footer className="bg-navy py-8 text-white">
      <div className="wrap grid gap-7 sm:grid-cols-3">
        <section>
          <h2 className="mb-4 text-xl">Filters</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/">All</Link>
            <Link href="/?category=electronics">Electronics</Link>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl">About Us</h2>
          <p>Everyday essentials for your home, wardrobe and workspace.</p>
        </section>
        <section>
          <h2 className="mb-4 text-xl">Follow Us</h2>
          <div className="flex gap-3">
            {["Facebook", "Twitter", "Instagram"].map((name, i) => (
              <a
                key={name}
                aria-label={name}
                href={
                  [
                    "https://facebook.com",
                    "https://x.com",
                    "https://instagram.com",
                  ][i]
                }
                className="grid size-9 place-items-center rounded-full bg-brand hover:bg-blue-600"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  fill="currentColor"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d={
                      [
                        "M14 23V13h3l.6-4H14V7q0-2 2-2h2V1h-3q-5 0-5 5v3H7v4h3v10Z",
                        "M23 5l-2.5.7A4.4 4.4 0 0012.8 10 13 13 0 013 5q-2 3 .9 6l-2-.5q0 3 3.5 4.4H3.6q1 3 4.2 3.2Q5 20 1 20q18 7 20-12Z",
                        "M7 2H17Q22 2 22 7V17Q22 22 17 22H7Q2 22 2 17V7Q2 2 7 2M7 4Q4 4 4 7V17Q4 20 7 20H17Q20 20 20 17V7Q20 4 17 4ZM12 7a5 5 0 100 10 5 5 0 000-10M12 9a3 3 0 100 6 3 3 0 000-6M17.5 5a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6",
                      ][i]
                    }
                  />
                </svg>
              </a>
            ))}
          </div>
        </section>
      </div>
      <p className="wrap mt-8 text-sm">
        © {new Date().getFullYear()} WhatBytes
      </p>
    </footer>
  );
}
