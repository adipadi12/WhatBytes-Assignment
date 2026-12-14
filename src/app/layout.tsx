import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
export const metadata = {
  title: { default: "Product Listing | WhatBytes", template: "%s | WhatBytes" },
  description: "Shop electronics, clothing and home essentials.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="wrap flex-1 py-7 md:py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
