import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy",
};

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-black py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mb-8">Shipping Policy</h1>
        <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-400">
          <p>Free shipping on all orders over $100 USD.</p>
          <h2 className="text-white text-xl font-semibold">Processing Time</h2>
          <p>Orders are processed within 1-2 business days. You will receive a confirmation email with tracking information once your order ships.</p>
          <h2 className="text-white text-xl font-semibold">Delivery Times</h2>
          <p>Domestic (US): 3-7 business days. International: 7-14 business days depending on destination.</p>
          <h2 className="text-white text-xl font-semibold">International Shipping</h2>
          <p>We ship to over 50 countries worldwide. Customs fees and import duties may apply and are the responsibility of the customer.</p>
          <h2 className="text-white text-xl font-semibold">Tracking</h2>
          <p>All orders include tracking information sent via email once your order is dispatched.</p>
        </div>
      </div>
    </div>
  );
}
