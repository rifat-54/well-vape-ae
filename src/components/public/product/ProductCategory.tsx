import Link from "next/link";
import { ArrowRight } from "lucide-react";


import type { ProductCategory as ProductCategoryType } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductCategoryProps {
  category: ProductCategoryType;
}

export default function ProductCategory({
  category,
}: ProductCategoryProps) {
  return (
    <section
      id={category.id}
      className="scroll-mt-24"
    >
      {/* Category Heading */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            {category.name}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#4A4A4A]">
            {category.description}
          </p>
        </div>

        {/* View All */}
        <Link
          href={category.viewAllUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-[#E6791E] px-4 py-2.5 text-sm font-bold text-[#E6791E] transition-all hover:bg-[#E6791E] hover:text-white"
        >
          View All
          <ArrowRight className="size-4" />
        </Link>

      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}