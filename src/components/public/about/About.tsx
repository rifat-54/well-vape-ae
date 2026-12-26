import Image from "next/image"

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#F9FAFB] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Store Image */}
        <div className="relative w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/well-vape-store.webp"
            alt="Well Vape physical store in Ajman"
            width={1400}
            height={800}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 55vw, 50vw"
            className="h-auto w-full rounded-2xl object-contain"
          />
        </div>

        {/* About Content */}
        <div className="flex flex-col justify-center">
          <span className="mb-3 text-xs font-bold tracking-[0.2em] text-[#E6791E] uppercase sm:text-sm">
            About Well Vape
          </span>

          <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-[#111827] sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl">
            An Ajman Vape Retailer Since 2022
          </h2>

          {/* Accent Line */}
          <div className="mt-5 h-1 w-16 rounded-full bg-[#E6791E]" />

          <p className="mt-6 text-base leading-7 text-[#4B5563] md:text-base lg:text-base xl:text-lg xl:leading-8">
            Well Vape is a UAE-based vape retailer established in Ajman in 2022.
            Our business features a wide range of vape products from
            international brands, including disposable vapes, pod kits,
            e-liquids, devices and accessories.
          </p>

          <p className="mt-4 text-base leading-7 text-[#4B5563] md:text-base lg:text-base xl:text-lg xl:leading-8">
            Product authenticity, a diverse product range and dependable
            customer service are central to our business. Our official website
            introduces Well Vape, our product selection and the retail services
            we provide to adult customers across the UAE.
          </p>
        </div>
      </div>
    </section>
  )
}
