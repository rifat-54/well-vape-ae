import {
  ShieldCheck,
  Truck,
  CreditCard,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Genuine Products",
    description: "Only original and authentic brands.",
  },
  {
    icon: Truck,
    title: "UAE-wide Delivery",
    description: "Fast and reliable delivery across the UAE.",
  },
  {
    icon: CreditCard,
    title: "Secure Shopping",
    description: "Safe and trusted online ordering.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Get help with products, orders and general queries.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 rounded-2xl bg-[#111827] px-6 py-7 text-white sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:gap-0 lg:px-7 lg:py-6">

        {/* Section Heading */}
        <div className="flex flex-col justify-center lg:pr-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E6791E]">
            Why Choose Well Vape
          </p>

          <h2 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[25px]">
            A Better Vape
            <br className="hidden lg:block" />
            Shopping Experience
          </h2>
        </div>

        {/* Feature Items */}
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className={`
                flex flex-col items-center justify-center text-center
                ${index % 2 === 0 ? "border-l-0" : "border-l-0"}
                border-white/20
                ${index >= 2 ? "sm:border-l" : ""}
                lg:min-h-[75px] lg:border-l lg:px-4
              `}
            >
              <Icon className="mb-2 size-7 text-[#E6791E] sm:size-8" />

              <h3 className="text-xs font-bold sm:text-sm">
                {feature.title}
              </h3>

              <p className="mt-1 max-w-[190px] text-[11px] leading-4 text-gray-300">
                {feature.description}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
}