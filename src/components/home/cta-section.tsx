"use client";

import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";
import Link from "next/link";

export function CtaSection() {
  return (
    <AnimatedSection className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white leading-tight">
          Ready to Experience{" "}
          <span className="text-[#D4AF37]">Quantum Wellness</span>?
        </h2>
        <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto">
          Join thousands of wellness-conscious individuals who have made Quantum Cure part of their daily routine.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/product" className="inline-flex items-center justify-center font-semibold transition-all duration-300 px-10 py-5 text-lg rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black hover:opacity-90">
            Order Quantum Cure Now
          </Link>
          <Link href="/contact" className="inline-flex items-center justify-center font-semibold transition-all duration-300 px-10 py-5 text-lg rounded-2xl border border-white text-white hover:bg-white hover:text-black">
            Contact Us
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
