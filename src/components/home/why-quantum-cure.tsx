"use client";

import { Card } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { motion } from "framer-motion";

const features = [
  {
    title: "Cellular Hydration Support",
    description: "Advanced alkaline formulation designed to support hydration at the cellular level for optimal wellness.",
    icon: "💧",
  },
  {
    title: "Mineral Replenishment",
    description: "Rich in 77 naturally occurring trace elements to support your body's mineral balance.",
    icon: "⚡",
  },
  {
    title: "Fulvic Mineral Technology",
    description: "Premium fulvic minerals known for their unique ability to support nutrient absorption.",
    icon: "🔬",
  },
  {
    title: "Active Lifestyle Support",
    description: "Formulated to support energy, vitality, and wellness for the modern active lifestyle.",
    icon: "🏃",
  },
];

export function WhyQuantumCure() {
  return (
    <AnimatedSection className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            Why <span className="text-[#D4AF37]">Quantum Cure</span>?
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Discover what makes our premium alkaline black water the choice for wellness-conscious individuals worldwide.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <Card hover className="h-full text-center">
                <span className="text-4xl block mb-4">{feature.icon}</span>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
