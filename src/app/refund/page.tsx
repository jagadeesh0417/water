import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-black py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mb-8">Refund Policy</h1>
        <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-400">
          <h2 className="text-white text-xl font-semibold">30-Day Satisfaction Guarantee</h2>
          <p>We stand behind the quality of Quantum Cure. If you are not satisfied with your purchase, contact us within 30 days for a full refund.</p>
          <h2 className="text-white text-xl font-semibold">How to Request a Refund</h2>
          <p>Email us at support@quantumcure.com with your order number and reason for return. We will provide instructions for the return process.</p>
          <h2 className="text-white text-xl font-semibold">Refund Processing</h2>
          <p>Refunds are processed within 5-7 business days after we receive your returned items. Refunds are issued to the original payment method.</p>
          <h2 className="text-white text-xl font-semibold">Damaged Items</h2>
          <p>If your order arrives damaged, please contact us immediately with photos of the damage for a replacement or refund.</p>
        </div>
      </div>
    </div>
  );
}
