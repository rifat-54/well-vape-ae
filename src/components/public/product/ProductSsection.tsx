import productsData from "@/data/products.json";
import type { ProductCategory as ProductCategoryType } from "@/types/product";
import ProductCategory from "./ProductCategory";

export default function ProductSection() {
const categories = productsData.categories as ProductCategoryType[];

  return (
    <section
      id="products"
      className="w-full bg-[#F9FAFB] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Main Section Heading */}
        <div className="mb-10 text-center">

          <p className="text-xs font-bold uppercase tracking-[2px] text-[#E6791E]">
            Our Product Range
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Explore Our Products
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#4A4A4A] sm:text-base">
            Explore our product categories and discover a wide selection
            available through the Well Vape online store.
          </p>

        </div>

        {/* All Categories */}
        <div className="space-y-14 sm:space-y-16">
          {categories.map((category) => (
            <ProductCategory
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </section>
  );
}