import Image from "next/image"

const guides = [
  {
    title: "Vape Ajman",
    description:
      "Ajman has a growing range of vape retail options for adult customers looking for different products and brands. Well Vape is an Ajman-based vape retailer established in 2022, offering products from leading international brands. Our product range includes disposable vapes, pod kits, vape devices, e-liquids and accessories with different product types, designs and specifications.\n\n For people searching for a vape store in Ajman, it is useful to learn about the retailer, its product range and the services it provides. Our business information covers the store location, available product categories and customer support. Visitors can also find details about the brands we carry and the products available through our online store. This page provides an overview of our presence in Ajman and the retail services we offer to adult customers in the UAE.",
    image: "/images/vape-ajman.webp",
    alt: "Vape Ajman",
  },
  {
    title: "Vape Delivery Ajman",
    description:
      "Vape delivery in Ajman is part of the online retail service offered by local stores across the UAE. Customers often look for information about delivery areas, service hours, estimated delivery times and the steps involved in placing an online order. Clear delivery details help visitors understand how a service works before they place an order.\n\n Well Vape provides delivery information for Ajman and nearby areas, along with details about service coverage across the UAE. Our delivery information includes available service areas, delivery schedules and order-related details. Customers can also find information about payment options and customer support through our online store. Delivery times may depend on the location, order time and service conditions. This section offers useful information for adults looking for details about vape delivery services in Ajman.",
    image: "/images/vape-delivery-ajman.webp",
    alt: "Vape Delivery Ajman",
  },
  {
    title: "Vape Shop UAE",
    description:
      "The UAE vape retail market includes different product categories, international brands and device types. Vape shops may offer disposable vapes, pod kits, vape devices, e-liquids and accessories, with each category having its own features and specifications. Product options can vary by brand, model and availability, so clear product information is useful when comparing different items.\n\n Well Vape is an Ajman-based retailer serving customers across the UAE through its retail and online services. Our product range includes items from leading global brands, with information about product types, specifications and available options. Visitors can learn more about vape retail services in the UAE, the brands available through our store and the different product categories we offer. This page also provides an overview of our business and helps visitors find relevant information about our store and its services.",
    image: "/images/vape-shop-uae.webp",
    alt: "Vape Shop UAE",
  },
]

export default function VapingGuides() {
  return (
    <section
      id="vaping-info"
      className="w-full bg-[#F9FAFB] px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="mb-7">
          <p className="text-xs font-bold tracking-[1.5px] text-[#E6791E] uppercase">
            Vaping Information
          </p>

          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            Vaping Guides & Useful Information
          </h2>

          <p className="mt-2 text-sm text-[#4A4A4A] sm:text-base">
            Learn more about vape products, features and the latest in the
            vaping world.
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
              <div className="mt-4 flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#111827] transition-colors group-hover:text-[#E6791E] sm:text-xl">
                    {guide.title}
                  </h3>

                  <p className="mt-2 text-[15px] leading-6 whitespace-pre-line text-[#4A4A4A]">
                    {guide.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
