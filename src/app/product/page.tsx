import type { Metadata } from "next";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";

export const metadata: Metadata = {
  title: "Quantum Cure™ | Premium Alkaline Black Water",
  description:
    "Experience the future of hydration. Premium alkaline black water infused with Fulvic Minerals and 77 Trace Elements.",
};

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-black pt-20 sm:pt-28 pb-12 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <ProductGallery />
          <ProductInfo />
        </div>
      </div>
    </div>
  );
}
