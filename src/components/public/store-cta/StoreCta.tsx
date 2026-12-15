import Link from "next/link";
import { ArrowUpRight, ShoppingCart } from "lucide-react";

const STORE_URL = "https://wellvapeuae.com/";

export default function StoreCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F9FAFB] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">

      {/* Left Decorative Smoke */}
      <div className="pointer-events-none absolute -left-16 top-0 -z-0 h-40 w-64 rounded-full bg-[#E6791E]/15 blur-[55px]" />

      {/* Right Decorative Smoke */}
      <div className="pointer-events-none absolute -right-16 bottom-0 -z-0 h-40 w-64 rounded-full bg-[#E6791E]/15 blur-[55px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] text-center">

        <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
          Explore the Full Range at Our Online Store
        </h2>

        <p className="mt-2 text-sm text-[#4A4A4A] sm:text-base">
          Browse 300+ products, top brands and the latest arrivals at wellvapeuae.com.
        </p>

        <Link
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E6791E] px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E06F0C] hover:shadow-lg"
        >
          <ShoppingCart className="size-4" />
          Shop Now at wellvapeuae.com
          <ArrowUpRight className="size-4" />
        </Link>

      </div>
    </section>
  );
}