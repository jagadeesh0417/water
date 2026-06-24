"use client";

import { Card } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { motion } from "framer-motion";
import { DNAAnimation } from "@/components/shared/dna-animation";

const sciencePoints = [
  {
    title: "Fulvic Minerals",
    description: "Fulvic acid is a natural compound that helps transport nutrients into cells and supports the body's natural detoxification processes. Our formulation uses premium fulvic minerals sourced from ancient deposits.",
  },
  {
    title: "77 Trace Elements",
    description: "Nature provides a complex symphony of trace elements essential for cellular function. Quantum Cure delivers 77 naturally occurring trace elements in a bioavailable form your body can recognize and utilize.",
  },
  {
    title: "Electrolyte Balance",
    description: "Proper electrolyte balance is fundamental to cellular health. Our formulation includes natural electrolytes to support hydration, muscle function, and overall wellness.",
  },
  {
    title: "Alkaline Formulation",
    description: "The alkaline nature of Quantum Cure is designed to support your body's natural pH balance, creating an environment where your cells can thrive.",
  },
  {
    title: "Cellular Hydration",
    description: "Through advanced formulation technology, Quantum Cure creates water that is more easily absorbed at the cellular level, supporting optimal hydration and nutrient delivery.",
  },
];

export function ScienceSection() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <DNAAnimation />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-sm tracking-widest uppercase">The Science Behind</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
              Quantum <span className="text-[#D4AF37]">Wellness</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            {sciencePoints.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <Card hover>
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] font-bold text-lg font-[Cinzel] mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">{point.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{point.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="hidden md:block">
            <Card className="sticky top-24">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-[#D4AF37]/5 via-black to-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/10">
                <div className="text-center p-8">
                  <span className="text-6xl block mb-4">🔬</span>
                  <h3 className="text-xl font-[Cinzel] text-white mb-3">Advanced Formulation</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Every bottle of Quantum Cure represents the intersection of nature&apos;s wisdom and modern wellness science.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
