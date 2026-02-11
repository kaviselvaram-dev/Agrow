import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SplitScreenSection from "@/components/landing/SplitScreenSection";
import SustainabilityQuotes from "@/components/SustainabilityQuotes";
import AgriFacts from "@/components/AgriFacts";
import PricingSection from "@/components/PricingSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <div id="information">
        <SplitScreenSection />
        <AgriFacts />
        <SustainabilityQuotes />
      </div>
      <PricingSection />
    </main>
  );
}
