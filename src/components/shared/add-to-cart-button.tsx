"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useCurrency } from "@/hooks/use-currency";
import { useToast } from "@/providers/toast-provider";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    slug: string;
  };
  variant?: "primary" | "gold";
  size?: "md" | "lg";
}

export function AddToCartButton({ product, variant = "gold", size = "lg" }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => {
        addItem({
          id: crypto.randomUUID(),
          product_id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          slug: product.slug,
        });
        toast("Added to cart", "success");
      }}
      className="w-full"
    >
      Add To Cart
    </Button>
  );
}
