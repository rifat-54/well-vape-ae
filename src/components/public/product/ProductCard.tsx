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
      <div className="relative aspect-square bg-white p-1.5 sm:p-2">
        <a
          href={product.productUrl}
          rel="noopener noreferrer"
          className="relative block h-full w-full overflow-hidden rounded-lg bg-[#F8F8F8]"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </a>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-2 pt-1 sm:p-4 sm:pt-2">

        {/* Category */}
        <p className="text-[9px] font-bold uppercase tracking-wide text-[#E6791E] sm:text-xs">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="mt-1 min-h-8 line-clamp-2 text-xs font-bold leading-4 text-[#111827] transition-colors group-hover:text-[#E6791E] sm:mt-2 sm:min-h-10 sm:text-base sm:leading-5">
          {product.name}
        </h3>

        {/* Price */}
        {/* <p className="mt-1 text-sm font-extrabold text-[#111827] sm:mt-2 sm:text-lg">
          {CURRENCY} {product.price.toFixed(2)}
        </p> */}

        {/* View Product */}
        <a
          href={product.productUrl}
          rel="noopener noreferrer"
          className="mt-auto mt-3 inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg bg-[#E6791E] px-2 py-2 text-[10px] font-bold text-white transition-colors hover:bg-[#E06F0C] sm:mt-4 sm:min-h-10 sm:gap-2 sm:px-3 sm:text-sm"
        >
          View Product
          <ArrowUpRight className="size-3 sm:size-4" />
        </a>
      </div>
    </article>
  );
}