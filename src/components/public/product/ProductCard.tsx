import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";

const CURRENCY = "AED";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E6791E]/50 hover:shadow-lg">

      {/* Product Image */}
      <a
        href={product.productUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-square overflow-hidden bg-[#F8F8F8] p-3 sm:p-4"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
        />
      </a>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">

        {/* Category */}
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#E6791E] sm:text-xs">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#111827] transition-colors group-hover:text-[#E6791E] sm:text-base">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mt-3">
          <p className="text-lg font-extrabold text-[#111827]">
            {CURRENCY} {product.price.toFixed(2)}
          </p>
        </div>

        {/* Buy Button */}
        <a
          href={product.productUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#E6791E] px-3 py-2 text-xs font-bold text-white transition-all hover:bg-[#E06F0C] sm:text-sm"
        >
          View Product
          <ArrowUpRight className="size-4" />
        </a>

      </div>
    </article>
  );
}