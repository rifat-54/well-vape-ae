import About from "@/components/public/about/About";
import Hero from "@/components/public/hero/Hero";
import ProductSection from "@/components/public/product/ProductSsection";
import Footer from "@/components/public/shared/Footer";
import Navbar from "@/components/public/shared/navbar";
import StoreCTA from "@/components/public/store-cta/StoreCta";
import StoreLocation from "@/components/public/store-location/StoreLocation";
import VapingGuides from "@/components/public/vaping-guide/VapingGuide";
import WhyChooseUs from "@/components/public/why-choolse-us/WhyChooseus";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <StoreLocation />
      <ProductSection />
      <WhyChooseUs />
      <VapingGuides />
      <StoreCTA />
      <Footer />
    </main>
  );
}