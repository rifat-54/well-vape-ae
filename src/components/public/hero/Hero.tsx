import Image from "next/image"
import Link from "next/link"

import {
  ArrowDown,
  ArrowUpRight,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const STORE_URL = "https://wellvapeuae.com/"

const features = [
  {
    icon: ShieldCheck,
    title: "Authentic",
    description: "Products",
  },
  {
    icon: Truck,
    title: "UAE-wide",
    description: "Delivery",
  },
  {
    icon: Headphones,
    title: "24/7",
    description: "Customer Support",
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-[#121212] text-white"
    >
      {/* =================================
          DESKTOP BACKGROUND IMAGE
      ================================= */}
      <Image
        src="/images/hero-desktop.webp"
        alt="Well Vape product collection"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 hidden object-cover object-center md:block"
      />

      {/* Desktop Overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, #101010 0%, rgba(16,16,16,0.98) 22%, rgba(16,16,16,0.85) 32%, rgba(16,16,16,0.45) 42%, rgba(16,16,16,0.12) 47%, transparent 52%)",
        }}
      />

      {/* =================================
          MOBILE IMAGE
      ================================= */}
      <div className="relative aspect-[4/3] w-full overflow-hidden md:hidden">
        <Image
          src="/images/hero-mobile.webp"
          alt="Well Vape product collection"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_72%]"
        />

        {/* Bottom gradient to blend into content */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121212] to-transparent" />
      </div>

      {/* =================================
          HERO CONTENT
      ================================= */}
      <div className="relative z-10 mx-auto w-full max-w-[1700px] px-5 pt-2 pb-10 md:px-8 md:py-24 lg:px-12 xl:px-16">
        <div className="max-w-[650px]">
          {/* Eyebrow */}
          <p className="mb-3 text-[10px] font-bold tracking-[2px] text-gray-300 uppercase sm:text-sm sm:tracking-[2.5px]">
            The Official Site of Well Vape
          </p>

          {/* Heading */}
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Well Vape
          </h1>

          {/* Subtitle */}
          <h2 className="mt-2 text-2xl leading-tight font-extrabold text-[#E6791E] sm:text-3xl md:mt-3 md:text-4xl lg:text-[44px]">
            A UAE Vape Retailer Built on Quality and Trust
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-[510px] text-[13px] leading-6 text-gray-200 sm:text-base sm:leading-7 md:mt-6">
            Based in Ajman, Well Vape offers a wide range of vape devices,
            disposable vapes, pod kits, e-liquids and accessories from leading
            international brands. Our official website presents our business,
            product range and retail services with useful information for
            customers throughout the UAE.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex w-full flex-col gap-3 min-[420px]:flex-row md:mt-8">
            <Button
              asChild
              className="h-12 w-full rounded-lg bg-[#E6791E] px-5 text-sm font-bold text-white hover:bg-[#E06F0C] min-[420px]:w-auto md:px-6"
            >
              <Link href="#products">
                Explore Our Products
                <ArrowDown className="ml-2 size-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 w-full rounded-lg border-white/40 bg-transparent px-5 text-sm font-semibold text-white hover:border-[#E6791E] hover:bg-white/10 hover:text-white min-[420px]:w-auto md:px-6"
            >
              <a href={STORE_URL} rel="noopener noreferrer">
                Place Online Order
                <ArrowUpRight className="ml-2 size-4 shrink-0" />
              </a>
            </Button>
          </div>

          {/* Features */}
          <div className="mt-8 grid max-w-[490px] grid-cols-3 gap-2 border-t border-white/20 pt-5 sm:gap-5 md:mt-10 md:pt-6">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-1.5 sm:gap-3"
                >
                  <Icon className="size-5 shrink-0 text-[#E6791E] sm:size-7" />

                  <div>
                    <p className="text-[10px] font-bold sm:text-sm">
                      {feature.title}
                    </p>

                    <p className="text-[9px] leading-4 text-gray-300 sm:text-xs">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
