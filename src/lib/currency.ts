export const currencies = {
  USD: { symbol: "$", name: "US Dollar", rate: 1 },
  INR: { symbol: "₹", name: "Indian Rupee", rate: 83.5 },
  CAD: { symbol: "C$", name: "Canadian Dollar", rate: 1.36 },
  HKD: { symbol: "HK$", name: "Hong Kong Dollar", rate: 7.83 },
  AED: { symbol: "د.إ", name: "UAE Dirham", rate: 3.67 },
  GBP: { symbol: "£", name: "British Pound", rate: 0.79 },
  EUR: { symbol: "€", name: "Euro", rate: 0.92 },
} as const;

export type CurrencyCode = keyof typeof currencies;

export function convertPrice(usdAmount: number, targetCurrency: CurrencyCode): number {
  const rate = currencies[targetCurrency]?.rate || 1;
  return Math.round(usdAmount * rate * 100) / 100;
}

export function getCurrencySymbol(code: string): string {
  return currencies[code as CurrencyCode]?.symbol || "$";
}

const countryCurrencyMap: Record<string, CurrencyCode> = {
  US: "USD", IN: "INR", CA: "CAD", HK: "HKD",
  AE: "AED", GB: "GBP", FR: "EUR", DE: "EUR",
  IT: "EUR", ES: "EUR", NL: "EUR", BE: "EUR",
};

export function detectCurrency(countryCode: string): CurrencyCode {
  return countryCurrencyMap[countryCode] || "USD";
}
