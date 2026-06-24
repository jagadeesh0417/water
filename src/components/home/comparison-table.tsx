"use client";

import { AnimatedSection } from "@/components/shared/animated-section";

const comparisons = [
  { feature: "Fulvic Minerals", quantum: true, ordinary: false },
  { feature: "77 Trace Minerals", quantum: true, ordinary: false },
  { feature: "Natural Electrolytes", quantum: true, ordinary: false },
  { feature: "Alkaline Formula", quantum: true, ordinary: false },
  { feature: "Functional Wellness Support", quantum: true, ordinary: false },
  { feature: "Cellular Hydration", quantum: true, ordinary: false },
  { feature: "Essential Hydration", quantum: true, ordinary: true },
];

export function ComparisonTable() {
  return (
    <AnimatedSection className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            Quantum Cure vs <span className="text-zinc-500">Ordinary Water</span>
          </h2>
          <p className="mt-4 text-zinc-400">See the difference premium wellness makes.</p>
        </div>

        <div className="rounded-2xl border border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-3 bg-zinc-900">
            <div className="p-4 text-sm font-semibold text-zinc-400">Feature</div>
            <div className="p-4 text-sm font-semibold text-[#D4AF37] text-center">Quantum Cure</div>
            <div className="p-4 text-sm font-semibold text-zinc-500 text-center">Ordinary Water</div>
          </div>
          {comparisons.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 ${i % 2 === 0 ? "bg-black" : "bg-zinc-950"}`}
            >
              <div className="p-4 text-sm text-zinc-300">{row.feature}</div>
              <div className="p-4 flex justify-center items-center">
                {row.quantum ? (
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <div className="p-4 flex justify-center items-center">
                {row.ordinary ? (
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
