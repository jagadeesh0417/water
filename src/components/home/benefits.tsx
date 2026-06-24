"use client";

import { Card } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Hydration Support",
    description: "Advanced alkaline water formulation designed to support optimal hydration.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M12 2C12 2 7 8 7 13C7 16.9 9.1 20 12 20C14.9 20 17 16.9 17 13C17 8 12 2 12 2Z" />
      </svg>
    ),
  },
  {
    title: "Daily Vitality",
    description: "Support your daily energy and wellness with essential minerals and electrolytes.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
      </svg>
    ),
  },
  {
    title: "Mineral Restoration",
    description: "Restore your body's natural mineral balance with 77 trace elements.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Wellness Support",
    description: "Comprehensive wellness support for your daily health and lifestyle needs.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M22 12H18L15 21L9 3L6 12H2" />
      </svg>
    ),
  },
  {
    title: "Recovery Support",
    description: "Support your body's natural recovery processes with essential electrolytes.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M12 8V12L15 15" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
  {
    title: "Active Lifestyle Support",
    description: "Designed for those who demand more from their wellness routine.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
        <path d="M22 12H18L15 21L9 3L6 12H2" />
      </svg>
    ),
  },
];

export function BenefitsSection() {
  return (
    <AnimatedSection className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            Premium <span className="text-[#D4AF37]">Benefits</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Every sip of Quantum Cure is designed to support your wellness journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card hover className="h-full">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
