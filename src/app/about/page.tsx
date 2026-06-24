import type { Metadata } from "next";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Quantum Health and our mission to revolutionize wellness through premium alkaline black water.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-[#D4AF37] text-sm tracking-widest uppercase">Our Story</span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold font-[Cinzel] text-white">
            About <span className="text-[#D4AF37]">Quantum Health</span>
          </h1>
        </div>
      </div>

      <AnimatedSection className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-[Cinzel] text-white mb-6">Our Mission</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              At Quantum Health, we believe that optimal wellness begins with what you put into your body. 
              Our mission is to revolutionize hydration by creating premium functional water that supports 
              your body&apos;s natural processes at the cellular level.
            </p>
            <h2 className="text-2xl sm:text-3xl font-[Cinzel] text-white mb-6">Our Vision</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              We envision a world where everyone has access to advanced wellness hydration. A world where 
              water is more than just water — it&apos;s a vehicle for optimal health, vitality, and cellular wellness.
            </p>
            <h2 className="text-2xl sm:text-3xl font-[Cinzel] text-white mb-6">Premium Quality Commitment</h2>
            <p className="text-zinc-400 leading-relaxed">
              Every batch of Quantum Cure is crafted with precision and care. We source the finest fulvic 
              minerals and naturally occurring trace elements to create a product that meets the highest 
              standards of quality and purity. Our commitment to excellence drives everything we do.
            </p>
          </Card>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { number: "50+", label: "Countries Served" },
              { number: "77", label: "Trace Elements" },
              { number: "100%", label: "Quality Guaranteed" },
            ].map((stat, i) => (
              <Card key={i} className="text-center py-8" hover>
                <p className="text-3xl sm:text-4xl font-bold text-[#D4AF37] font-[Cinzel]">{stat.number}</p>
                <p className="text-zinc-400 mt-2">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
