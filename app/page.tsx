import Catalogs from "@/components/sections/Catalogs";
import ContactUs from "@/components/sections/ContactUs";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import OurProducts from "@/components/sections/OurProducts";
import ProductLines from "@/components/sections/ProductLines";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import LocationMap from "@/components/ui/LocationMap";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <OurProducts />
      <div className="bg-[linear-gradient(180deg,#FFFFFF_61.06%,#DFDFDE_100%)] bg-blend-darken">
        <Catalogs />
        <HowItWorks />
      </div>
      <ProductLines />
      <div className="bg-[linear-gradient(180deg,#FFFFFF_61.06%,#DFDFDE_100%)] bg-blend-darken">
        <WhyChooseUs />
        <ContactUs />
      </div>
      <LocationMap address={siteConfig.address} className="mt-10 h-80" />
    </main>
  );
}
