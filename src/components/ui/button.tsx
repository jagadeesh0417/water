"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "primary" && "bg-white text-black hover:bg-zinc-200",
          variant === "secondary" && "bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-800",
          variant === "outline" && "border border-white text-white hover:bg-white hover:text-black",
          variant === "ghost" && "text-white hover:bg-white/10",
          variant === "gold" && "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black hover:opacity-90",
          size === "sm" && "px-4 py-2 text-sm rounded-lg",
          size === "md" && "px-6 py-3 text-sm rounded-xl",
          size === "lg" && "px-8 py-4 text-base rounded-xl",
          size === "xl" && "px-10 py-5 text-lg rounded-2xl",
          className
        )}
        {...props}
      >
        {loading ? (
          <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
export type { ButtonProps };
