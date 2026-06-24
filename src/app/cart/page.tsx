"use client";

import { useCart } from "@/hooks/use-cart";
import { useCurrency } from "@/hooks/use-currency";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();
  const { convert, symbol } = useCurrency();
  const [checkingOut, setCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setCheckingOut(true);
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
      console.error("Checkout error:", error);
    } finally {
      setCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-24">
        <div className="max-w-2xl mx-auto px-4 text-center py-24">
          <h1 className="text-3xl font-bold font-[Cinzel] text-white mb-4">Your Cart is Empty</h1>
          <p className="text-zinc-400 mb-8">Looks like you haven&apos;t added anything yet.</p>
          <Link href="/product" className="inline-flex items-center justify-center font-semibold transition-all duration-300 px-8 py-4 text-base rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black hover:opacity-90">
            Shop Quantum Cure
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-[Cinzel] text-white mb-8">Shopping Cart</h1>

        <div className="space-y-4 mb-8">
          {items.map(item => (
            <Card key={item.id} className="flex gap-4 p-4">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0">
                {item.image && (
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium">{item.name}</h3>
                <p className="text-[#D4AF37] mt-1">{symbol}{convert(item.price).toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-zinc-700 rounded-lg">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 text-zinc-400 hover:text-white">-</button>
                    <span className="px-3 py-1.5 text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 text-zinc-400 hover:text-white">+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-sm text-red-400 hover:text-red-300">
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">{symbol}{(convert(item.price) * item.quantity).toFixed(2)}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-400">Subtotal</span>
            <span className="text-2xl font-bold text-white">{symbol}{convert(totalPrice).toFixed(2)}</span>
          </div>
          <p className="text-sm text-zinc-500 mb-6">Free shipping on orders over $100</p>
          <Button variant="gold" size="lg" className="w-full" onClick={handleCheckout} loading={checkingOut}>
            Proceed to Checkout
          </Button>
        </Card>
      </div>
    </div>
  );
}
