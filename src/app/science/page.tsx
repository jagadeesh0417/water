import type { Metadata } from "next";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "The Science",
  description: "Discover the science behind Quantum Cure — Fulvic Minerals, Trace Elements, Alkaline Water, and Cellular Hydration.",
};

const scienceArticles = [
  {
    title: "Fulvic Minerals",
    content:
      "Fulvic acid is a natural compound formed through the microbial degradation of organic matter over thousands of years. It is one of the most bioactive components of humus, known for its ability to chelate minerals and enhance nutrient absorption at the cellular level. In Quantum Cure, we use premium fulvic minerals sourced from ancient deposits, ensuring the highest purity and bioavailability.",
  },
  {
    title: "77 Trace Elements",
    content:
      "The human body requires a complex symphony of trace elements for optimal function. Quantum Cure delivers 77 naturally occurring trace elements in a bioavailable form. These elements work synergistically to support enzymatic reactions, cellular signaling, and overall metabolic wellness. Each element plays a unique role in the body's intricate biochemical processes.",
  },
  {
    title: "Alkaline Water Science",
    content:
      "Alkaline water has a higher pH level than regular drinking water. The alkaline nature of Quantum Cure is designed to support your body's natural pH balance. Proper pH balance is essential for cellular function, enzyme activity, and overall wellness. Our formulation achieves its alkaline properties through natural minerals rather than artificial additives.",
  },
  {
    title: "Hydration Science",
    content:
      "Optimal hydration is about more than just drinking water — it's about absorption at the cellular level. Quantum Cure is formulated to create water clusters that are more easily recognized and utilized by your cells. Combined with natural electrolytes, this advanced hydration technology supports better cellular hydration and nutrient delivery.",
  },
  {
    title: "Wellness Technology",
    content:
      "Quantum Cure represents the convergence of nature's wisdom and modern wellness science. Our proprietary formulation process ensures that every bottle delivers consistent quality and potency. From sourcing to bottling, every step is designed to preserve the integrity of our premium ingredients.",
  },
];

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-[#D4AF37] text-sm tracking-widest uppercase">The Science Behind</span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold font-[Cinzel] text-white">
            Quantum <span className="text-[#D4AF37]">Wellness</span>
          </h1>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Explore the science behind our premium alkaline black water formulation.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-24 space-y-8">
        {scienceArticles.map((article, i) => (
          <AnimatedSection key={article.title} delay={i * 0.1}>
            <Card hover>
              <div className="flex items-start gap-4">
                <span className="text-[#D4AF37] font-bold text-lg font-[Cinzel] flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-white mb-3">{article.title}</h2>
                  <p className="text-zinc-400 leading-relaxed">{article.content}</p>
                </div>
              </div>
            </Card>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
