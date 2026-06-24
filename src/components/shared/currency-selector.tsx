"use client";

import { useCurrency } from "@/hooks/use-currency";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function CurrencySelector() {
  const { currency, setCurrency, availableCurrencies } = useCurrency();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800"
      >
        <span>{currency}</span>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden">
            {availableCurrencies.map(([code, info]) => (
              <button
                key={code}
                onClick={() => { setCurrency(code); setOpen(false); }}
                className={cn(
                  "w-full px-4 py-3 text-left text-sm flex items-center justify-between hover:bg-zinc-800 transition-colors",
                  code === currency ? "text-[#D4AF37]" : "text-zinc-300"
                )}
              >
                <span>{info.symbol} {code}</span>
                <span className="text-zinc-500 text-xs">{info.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
