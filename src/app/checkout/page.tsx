"use client";

import { useCart } from "@/hooks/use-cart";
import { useCurrency } from "@/hooks/use-currency";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const { convert, symbol } = useCurrency();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(i => ({
            id: i.product_id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-[Cinzel] text-white mb-8">Checkout</h1>
        <Card className="p-6 space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-zinc-300">{item.name} x{item.quantity}</span>
              <span className="text-white">{symbol}{convert(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-zinc-800 pt-4 flex justify-between">
            <span className="text-white font-semibold">Total</span>
            <span className="text-[#D4AF37] font-bold text-xl">{symbol}{convert(totalPrice).toFixed(2)}</span>
          </div>
          <Button variant="gold" size="lg" className="w-full" onClick={handleCheckout} loading={loading}>
            Pay with Stripe
          </Button>
          <p className="text-xs text-zinc-500 text-center">
            Secure checkout powered by Stripe. Your payment info is encrypted.
          </p>
        </Card>
      </div>
    </div>
  );
}
