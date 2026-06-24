"use client";

import { motion } from "framer-motion";

const trustItems = [
  { value: "Fulvic Minerals", label: "Premium Formulation" },
  { value: "77 Trace Elements", label: "Naturally Occurring" },
  { value: "Alkaline Formula", label: "Optimal pH Balance" },
  { value: "Global Wellness", label: "Trusted Worldwide" },
];

export function TrustBar() {
  return (
    <section className="bg-zinc-950 border-y border-zinc-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-sm sm:text-base font-semibold text-[#D4AF37]">{item.value}</p>
              <p className="text-xs text-zinc-500 mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
