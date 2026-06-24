"use client";

import { createContext, useState, useEffect, type ReactNode } from "react";
import { currencies, type CurrencyCode, convertPrice } from "@/lib/currency";

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  convert: (usdAmount: number) => number;
  symbol: string;
  availableCurrencies: [CurrencyCode, typeof currencies.USD][];
}

export const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    const stored = localStorage.getItem("qc_currency") as CurrencyCode;
    if (stored && currencies[stored]) setCurrencyState(stored);
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem("qc_currency", code);
  };

  const symbol = currencies[currency]?.symbol || "$";
  const availableCurrencies = Object.entries(currencies) as [CurrencyCode, typeof currencies.USD][];

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        convert: (usdAmount) => convertPrice(usdAmount, currency),
        symbol,
        availableCurrencies,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}
