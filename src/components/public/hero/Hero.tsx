import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const STORE_URL = "https://wellvapeuae.com/";

const features = [
  {
    icon: ShieldCheck,
    title: "Authentic",
    description: "Genuine Products",
  },
  {
    icon: Truck,
    title: "UAE-wide",
    description: "Delivery",
  },
  {
    icon: Headphones,
    title: "Customer",
    description: "Support",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[580px] w-full items-center overflow-hidden bg-[#121212] text-white sm:min-h-[620px] lg:min-h-[650px]"
    >
      {/* Background Image */}
      <Image
        src="/images/hero-products.webp"
        alt="Well Vape product collection"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />

      {/* LEFT SIDE SHADOW ONLY */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, #101010 0%, rgba(16,16,16,0.98) 22%, rgba(16,16,16,0.85) 32%, rgba(16,16,16,0.45) 42%, rgba(16,16,16,0.12) 47%, transparent 52%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1700px] px-5 py-16 sm:px-8 lg:px-12 xl:px-16">

        <div className="max-w-[650px]">

          {/* Eyebrow */}
          <p className="mb-4 text-xs font-bold uppercase tracking-[2.5px] text-gray-300 sm:text-sm">
            The Official Site of Well Vape
          </p>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Well Vape
          </h1>

          {/* Subtitle */}
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#E6791E] sm:text-4xl lg:text-[44px]">
            Your Vape Store in Ajman
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-[510px] text-sm leading-7 text-gray-200 sm:text-base">
            A trusted vape store in Ajman offering a wide range of
            authentic vape devices, disposable vapes, pod kits,
            e-liquids and accessories from leading global brands.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">

            <Button
              asChild
              className="h-12 rounded-lg bg-[#E6791E] px-6 font-bold text-white transition-all hover:bg-[#E06F0C]"
            >
              <Link href="#products">
                Explore Our Products
                <ArrowDown className="ml-2 size-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-white/40 bg-transparent px-6 font-semibold text-white hover:border-[#E6791E] hover:bg-white/10 hover:text-white"
            >
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Shop at wellvapeuae.com
                <ArrowUpRight className="ml-2 size-4" />
              </a>
            </Button>

          </div>

          {/* Features */}
          <div className="mt-10 grid max-w-[490px] grid-cols-3 gap-3 border-t border-white/20 pt-6 sm:gap-5">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <Icon className="size-6 shrink-0 text-[#E6791E] sm:size-7" />

                  <div>
                    <p className="text-[11px] font-bold sm:text-sm">
                      {feature.title}
                    </p>

                    <p className="text-[10px] text-gray-300 sm:text-xs">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}