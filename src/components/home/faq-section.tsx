"use client";

import { AnimatedSection } from "@/components/shared/animated-section";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "What is Quantum Cure?",
    a: "Quantum Cure is a premium alkaline black water infused with fulvic minerals and 77 naturally occurring trace elements. It's designed to support optimal hydration, mineral replenishment, and overall wellness.",
  },
  {
    q: "What makes Quantum Cure different from regular water?",
    a: "Unlike regular water, Quantum Cure contains fulvic minerals, natural electrolytes, and 77 trace elements in a bioavailable form. Our alkaline formulation is designed to support cellular hydration and mineral absorption.",
  },
  {
    q: "How should I consume Quantum Cure?",
    a: "We recommend drinking Quantum Cure throughout the day for optimal hydration. It's perfect for morning hydration, during workouts, or anytime you need a wellness boost.",
  },
  {
    q: "Is Quantum Cure safe for daily consumption?",
    a: "Yes, Quantum Cure is formulated for daily use as part of a healthy lifestyle. It contains naturally occurring minerals and electrolytes that support your body's wellness.",
  },
  {
    q: "Where is Quantum Cure available?",
    a: "Quantum Cure is available for global shipping through our website. We ship to over 50 countries worldwide.",
  },
  {
    q: "What is the shelf life of Quantum Cure?",
    a: "Quantum Cure has a shelf life of 24 months when stored in a cool, dry place away from direct sunlight.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection className="py-24 bg-black">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            Frequently Asked <span className="text-[#D4AF37]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-zinc-800 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors"
              >
                <span className="text-white font-medium pr-4">{faq.q}</span>
                <svg
                  className={cn(
                    "w-5 h-5 text-[#D4AF37] flex-shrink-0 transition-transform duration-300",
                    openIndex === i && "rotate-180"
                  )}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-zinc-400 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
