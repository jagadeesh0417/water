import { HeroSection } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { WhyQuantumCure } from "@/components/home/why-quantum-cure";
import { BenefitsSection } from "@/components/home/benefits";
import { ScienceSection } from "@/components/home/science-section";
import { ComparisonTable } from "@/components/home/comparison-table";
import { WhoUses } from "@/components/home/who-uses";
import { TestimonialsSection } from "@/components/home/testimonials";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <WhyQuantumCure />
      <BenefitsSection />
      <ScienceSection />
      <ComparisonTable />
      <WhoUses />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
