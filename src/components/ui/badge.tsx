import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full",
        variant === "default" && "bg-zinc-800 text-zinc-200",
        variant === "gold" && "bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30",
        variant === "outline" && "border border-zinc-700 text-zinc-300",
        className
      )}
    >
      {children}
    </span>
  );
}
