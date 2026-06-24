"use client";

import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/shared/star-rating";
import { AddToCartButton } from "@/components/shared/add-to-cart-button";
import { useCurrency } from "@/hooks/use-currency";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";

const product = {
  id: "qc-001",
  name: "Quantum Cure™",
  tagline: "Premium Alkaline Black Water",
  price: 49.99,
  comparePrice: 64.99,
  rating: 4.8,
  reviews: 247,
  description:
    "Experience the future of hydration with Quantum Cure™. Our premium alkaline black water is infused with fulvic minerals and 77 naturally occurring trace elements, crafted to support your body's wellness at the cellular level.",
  ingredients:
    "Purified Alkaline Water, Fulvic Acid Complex, 77 Naturally Occurring Trace Elements, Natural Electrolytes (Potassium, Magnesium, Calcium), Ionic Minerals.",
  benefits:
    "• Supports cellular hydration\n• Provides essential trace minerals\n• Supports natural electrolyte balance\n• Alkaline formulation for pH support\n• Premium wellness hydration",
  directions:
    "Shake gently before opening. Drink 1-2 bottles daily for optimal hydration. Best consumed chilled. Store in a cool, dry place.",
  inStock: true,
};

export function ProductInfo() {
  const { convert, symbol } = useCurrency();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="gold">New</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mt-3">
          {product.name}
        </h1>
        <p className="text-lg text-zinc-400 mt-1">{product.tagline}</p>
      </div>

      <div className="flex items-center gap-4">
        <StarRating rating={5} />
        <span className="text-sm text-zinc-500">{product.rating} ({product.reviews} reviews)</span>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-[#D4AF37]">
          {symbol}{convert(product.price).toFixed(2)}
        </span>
        {product.comparePrice && (
          <span className="text-lg text-zinc-500 line-through">
            {symbol}{convert(product.comparePrice).toFixed(2)}
          </span>
        )}
        <Badge variant="gold">Save 23%</Badge>
      </div>

      <p className="text-zinc-400 leading-relaxed">{product.description}</p>

      <div className="flex items-center gap-3">
        <div className="flex items-center border border-zinc-700 rounded-xl">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-3 text-zinc-400 hover:text-white"
          >
            -
          </button>
          <span className="px-4 py-3 text-white font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-3 text-zinc-400 hover:text-white"
          >
            +
          </button>
        </div>
        <span className="text-sm text-zinc-500">
          {symbol}{(convert(product.price) * quantity).toFixed(2)} total
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <AddToCartButton
          product={{
            id: product.id,
            name: product.name,
            price: product.price,
            image: "/images/product-1.svg",
            slug: "quantum-cure",
          }}
        />
        <Button variant="primary" size="lg" className="w-full sm:w-auto">
          Buy Now
        </Button>
      </div>

      <div className="text-sm text-zinc-500 flex items-center gap-2">
        <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        {product.inStock ? "In Stock" : "Currently Out of Stock"} — Free shipping on orders over $100
      </div>

      <Tabs defaultValue="ingredients" className="pt-4">
        <TabsList>
          <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="directions">Directions</TabsTrigger>
        </TabsList>
        <TabsContent value="ingredients">
          <p className="text-zinc-400 text-sm leading-relaxed">{product.ingredients}</p>
        </TabsContent>
        <TabsContent value="benefits">
          <div className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">{product.benefits}</div>
        </TabsContent>
        <TabsContent value="directions">
          <p className="text-zinc-400 text-sm leading-relaxed">{product.directions}</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
