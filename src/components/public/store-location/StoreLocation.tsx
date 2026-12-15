import Image from "next/image";
import {
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

// https://www.google.com/maps/search/?api=1&query=Well+Vape+Ajman+UAE

const MAPS_URL =
  "https://maps.app.goo.gl/1kHauGx4hwGg6KCd9";

export default function StoreLocation() {
  return (
    <section
      id="store"
      className="w-full px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 rounded-2xl bg-[#E8E8D7] p-5 sm:p-7 lg:grid-cols-[0.85fr_1.25fr_0.95fr] lg:gap-8 lg:p-7">

        {/* Left: Store Introduction */}
        <div className="flex flex-col justify-center">

          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#E6791E]">
            Our Store
          </p>

          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl">
            Visit Well Vape
            <br />
            in Ajman
          </h2>

          <p className="mt-3 max-w-[320px] text-sm leading-6 text-[#374151]">
            Explore a wide range of vape products at our Ajman store.
            Get product advice, see the latest arrivals and shop with
            confidence.
          </p>

        </div>

       {/* Middle: Store Image */}
<div className="relative aspect-[7/4] w-full overflow-hidden rounded-xl bg-[#E8E8D7]">
  <Image
    src="/images/Well-Vape-Store-Exterior.webp"
    alt="Well Vape storefront in Ajman, UAE"
    fill
    priority
    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
    className="object-cover object-center"
  />
</div>

        {/* Right: Location and Hours */}
        <div className="flex flex-col justify-center gap-5 lg:pl-2">

          {/* Store Location */}
          <div className="flex items-start gap-4">
            <MapPin className="mt-0.5 size-7 shrink-0 text-[#E6791E]" />

            <div>
              <h3 className="text-sm font-bold text-[#111827]">
                Store Location
              </h3>

              <p className="mt-0.5 text-sm text-[#374151]">
                Ajman, United Arab Emirates
              </p>
            </div>
          </div>

          {/* Store Hours */}
          <div className="flex items-start gap-4">
            <Clock className="mt-0.5 size-7 shrink-0 text-[#E6791E]" />

            <div>
              <h3 className="text-sm font-bold text-[#111827]">
                Store Hours
              </h3>

              <p className="mt-0.5 text-sm leading-6 text-[#374151]">
                Sat – Thu: 10:00 AM – 10:00 PM
                <br />
                Friday: 4:00 PM – 10:00 PM
              </p>
            </div>
          </div>

          {/* Google Maps Button */}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#E6791E] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#E06F0C] sm:w-fit lg:w-full"
          >
            Get Directions on Google Maps
            <ArrowUpRight className="size-4 shrink-0" />
          </a>

        </div>

      </div>
    </section>
  );
}