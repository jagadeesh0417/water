"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const images = [
  { id: 1, url: "/images/product-1.svg", alt: "Quantum Cure Bottle Front" },
  { id: 2, url: "/images/product-2.svg", alt: "Quantum Cure Bottle Side" },
  { id: 3, url: "/images/product-3.svg", alt: "Quantum Cure Lifestyle" },
  { id: 4, url: "/images/product-4.svg", alt: "Quantum Cure Ingredients" },
];

export function ProductGallery() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 glow-gold">
        <Image
          src={images[selected].url}
          alt={images[selected].alt}
          fill
          className="object-cover hover:scale-105 transition-transform duration-700"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setSelected(i)}
            className={cn(
              "relative aspect-square rounded-xl overflow-hidden border-2 transition-all",
              i === selected ? "border-[#D4AF37] glow-gold" : "border-zinc-800 hover:border-zinc-600"
            )}
          >
            <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="20vw" />
          </button>
        ))}
      </div>
    </div>
  );
}
