import type { Metadata } from "next";
import { DistributorForm } from "./distributor-form";

export const metadata: Metadata = {
  title: "Distributor Program",
  description: "Join the Quantum Cure global distributor network. Bring premium alkaline black water to your market.",
};

export default function DistributorPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[Cinzel] text-white">
            Distributor <span className="text-[#D4AF37]">Program</span>
          </h1>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Partner with Quantum Health to bring Quantum Cure to your region. Join our global distribution network.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pb-24">
        <DistributorForm />
      </div>
    </div>
  );
}
