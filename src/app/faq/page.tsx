import type { Metadata } from "next";
import { FaqSection } from "@/components/home/faq-section";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Quantum Cure premium alkaline black water.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-black pt-16 sm:pt-24">
      <FaqSection />
    </div>
  );
}
