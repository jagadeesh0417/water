import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Order Confirmed",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="max-w-2xl mx-auto px-4 text-center py-24">
        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mb-4">
          Order Confirmed!
        </h1>
        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
          Thank you for your order. You&apos;ll receive a confirmation email with your order details and tracking information.
        </p>
        <Link href="/" className="inline-flex items-center justify-center font-semibold transition-all duration-300 px-8 py-4 text-base rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black hover:opacity-90">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
