import { Footer } from "@/components/layout/Footer";
import { NavBar } from "@/components/layout/NavBar";
import { FlowEngine } from "@/components/flow/FlowEngine";
import { DiskFirstSection } from "@/components/sections/DiskFirstSection";
import { ExplainersSection } from "@/components/sections/ExplainersSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhySection } from "@/components/sections/WhySection";

export default function App() {
  return (
    <main className="page">
      <NavBar />
      <HeroSection />
      <FlowEngine />
      <ExplainersSection />
      <WhySection />
      <DiskFirstSection />
      <Footer />
    </main>
  );
}
