import HeroSection from "./components/sections/HeroSection";
import ProblemsSection from "./components/sections/ProblemsSection";
import SolutionSection from "./components/sections/SolutionSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import PatientEngagementSection from "./components/sections/PatientEngagementSection";
import MarketingConversionSection from "./components/sections/MarketingConversionSection";
import BenefitsSection from "./components/sections/BenefitsSection";
import HowItWorksSection from "./components/sections/HowItWorksSection";
import FinalConversionSection from "./components/sections/FinalConversionSection";
import LeadFormSection from "./components/sections/LeadFormSection";
import StickyBottomBar from "./components/StickyBottomBar";
import DemoModal from "./components/DemoModal";
import { DemoModalProvider } from "./context/DemoModalContext";

export default function App() {
  return (
    <DemoModalProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#171717]">
        <main className="flex-1">
          <HeroSection />
          <ProblemsSection />
          <SolutionSection />
          <FeaturesSection />
          <PatientEngagementSection />
          <MarketingConversionSection />
          <BenefitsSection />
          <HowItWorksSection />
          <FinalConversionSection />
          <LeadFormSection />
        </main>
        <StickyBottomBar heroId="top" />
        <DemoModal />
      </div>
    </DemoModalProvider>
  );
}
