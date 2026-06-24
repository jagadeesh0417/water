import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { CartProvider } from "@/providers/cart-provider";
import { CurrencyProvider } from "@/providers/currency-provider";
import { ToastProvider } from "@/providers/toast-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

export const metadata: Metadata = {
  title: {
    default: "Quantum Cure™ | Premium Alkaline Black Water",
    template: "%s | Quantum Cure™",
  },
  description:
    "Premium Alkaline Black Water infused with Fulvic Minerals and 77 Naturally Occurring Trace Elements. Fuel Your Cells. Restore Your Vitality.",
  keywords: [
    "Quantum Cure",
    "alkaline water",
    "black water",
    "fulvic minerals",
    "wellness",
    "hydration",
    "premium water",
  ],
  openGraph: {
    title: "Quantum Cure™ | Premium Alkaline Black Water",
    description:
      "Premium Alkaline Black Water infused with Fulvic Minerals and 77 Naturally Occurring Trace Elements.",
    siteName: "Quantum Cure",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantum Cure™ | Premium Alkaline Black Water",
    description:
      "Premium Alkaline Black Water infused with Fulvic Minerals and 77 Naturally Occurring Trace Elements.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="min-h-screen bg-black text-white antialiased">
        <CurrencyProvider>
          <CartProvider>
            <ToastProvider>
              <Header />
              <CartDrawer />
              <main className="pt-16 sm:pt-20">{children}</main>
              <Footer />
            </ToastProvider>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
