import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturesSection } from "@/components/FeaturesSection";
import { PricingSection } from "@/components/PricingSection";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-black text-white">
      <Header />
      <Hero />
      <FeaturesSection />
      <PricingSection />
    </main>
  );
}
