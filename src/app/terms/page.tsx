import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mb-8">Terms & Conditions</h1>
        <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-400">
          <p>Last updated: January 2025</p>
          <h2 className="text-white text-xl font-semibold">General</h2>
          <p>By purchasing Quantum Cure products, you agree to these terms and conditions. Please read them carefully.</p>
          <h2 className="text-white text-xl font-semibold">Product Usage</h2>
          <p>Quantum Cure is a wellness beverage intended for daily hydration. These statements have not been evaluated by the FDA. Our products are not intended to diagnose, treat, cure, or prevent any disease.</p>
          <h2 className="text-white text-xl font-semibold">Orders</h2>
          <p>All orders are subject to availability and acceptance. We reserve the right to cancel any order for any reason.</p>
          <h2 className="text-white text-xl font-semibold">Pricing</h2>
          <p>Prices are subject to change without notice. All prices are in USD unless otherwise specified.</p>
        </div>
      </div>
    </div>
  );
}
