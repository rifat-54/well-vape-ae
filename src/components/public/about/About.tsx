import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Authentic & Genuine Products",
  "Wide Product Selection",
  "Trusted Customer Support",
  "Serving the UAE Since 2022",
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#F9FAFB] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-[0.95fr_1.1fr_0.75fr] lg:gap-7">

        {/* Store Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl sm:aspect-[2/1] lg:aspect-[2/1]">
          <Image
            src="/images/well-vape-store.webp"
            alt="Well Vape physical store in Ajman"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 35vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* About Content */}
        <div className="flex flex-col justify-center">

          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#E6791E]">
            About Well Vape
          </p>

          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl">
            Your Local Vape Store in Ajman
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#4A4A4A] sm:text-[15px] sm:leading-7">
            Well Vape is a UAE-based vape store, proudly operating in
            Ajman since 2022. We focus on authentic products, popular
            brands and a reliable shopping experience for adult
            customers who value quality, variety and great service.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-4 border-t border-gray-200 pt-5 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">

          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3"
            >
              <CheckCircle2
                className="size-5 shrink-0 fill-[#E6791E] text-white"
                strokeWidth={2.5}
              />

              <p className="text-sm font-medium text-[#111827]">
                {benefit}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}