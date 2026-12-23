import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const guides = [
  {
    title: "Vape Device Guide",
    description:
      "Understand different types of vape devices and how they work.",
    image: "https://wellvapeuae.com/wp-content/uploads/2025/06/Top_5_Pod_Kit_Devices_in_Dubai_2025.jpg",
    alt: "Collection of vape devices",
  },
  {
    title: "E-liquid Basics",
    description:
      "Learn about e-liquid types, flavours and nicotine strengths.",
    image: "https://wellvapeuae.com/wp-content/uploads/2025/05/Buy-Vape-Pods-Online.webp",
    alt: "E-liquid bottles and flavours",
  },
  {
    title: "Vape Coils Explained",
    description:
      "Discover how vape coils work and why they matter for flavour and performance.",
    image: "https://wellvapeuae.com/wp-content/uploads/2025/08/Beginners-Guide-to-Vaping.webp",
    alt: "Close-up of a vape coil",
  },
];

export default function VapingGuides() {
  return (
    <section
      id="vaping-info"
      className="w-full bg-[#F9FAFB] px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#E6791E]">
            Vaping Information
          </p>

          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            Vaping Guides & Useful Information
          </h2>

          <p className="mt-2 text-sm text-[#4A4A4A] sm:text-base">
            Learn more about vape products, features and the latest in the vaping world.
          </p>
        </div>

        {/* Guide Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {guides.map((guide) => (
            <article
              key={guide.title}
              className="group overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E6791E]/40 hover:shadow-lg"
            >

              {/* Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                <Image
                  src={guide.image}
                  alt={guide.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex items-start justify-between gap-3 p-5">

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#111827] transition-colors group-hover:text-[#E6791E] sm:text-lg">
                    {guide.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#4A4A4A]">
                    {guide.description}
                  </p>
                </div>

                {/* Decorative Arrow */}
                {/* <div className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#374151] transition-all duration-300 group-hover:border-[#E6791E] group-hover:bg-[#E6791E] group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </div> */}

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}