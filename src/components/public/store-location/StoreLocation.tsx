
import Image from "next/image";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";

const MAPS_URL = "https://maps.app.goo.gl/1kHauGx4hwGg6KCd9";

export default function StoreLocation() {
  return (
    <section
      id="store"
      className="w-full bg-[#F9FAFB] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-14">

        {/* Left Column: Store Information */}
        <div className="flex flex-col justify-center">

          <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E6791E] sm:text-sm">
            Our Store
          </span>

          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
            Visit Well Vape
            <span className="mt-1 block text-[#E6791E]">
              in Ajman, UAE
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#4B5563] sm:text-base sm:leading-8">
            Visit our store in Ajman and explore our location.
            Our team is available to assist you with product
            information and customer enquiries.
          </p>

          {/* Store Information */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Location */}
            <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                <MapPin className="size-5 text-[#E6791E]" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#111827]">
                  Store Location
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Ajman, United Arab Emirates
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                <Clock className="size-5 text-[#E6791E]" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#111827]">
                  Store Hours
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Open 24 Hours
                  <br />
                  7 Days a Week
                </p>
              </div>
            </div>

          </div>

          {/* Google Maps Button */}
          <div className="mt-7">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#E6791E] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#CF6815] hover:shadow-md"
            >
              Get Directions on Google Maps
              <ArrowUpRight className="size-4" />
            </a>
          </div>

        </div>

        {/* Right Column: Original Store Image */}
        <div className="w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/Well-Vape-Store-Exterior.webp"
            alt="Well Vape storefront in Ajman, UAE"
            width={1400}
            height={800}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="block h-auto w-full object-contain"
          />
        </div>

      </div>
    </section>
  );
}
