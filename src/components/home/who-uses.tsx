"use client";

import { Card } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { motion } from "framer-motion";

const users = [
  {
    title: "Entrepreneurs",
    description: "Busy founders who demand peak mental clarity and sustained energy throughout their day.",
    icon: "💼",
  },
  {
    title: "Executives",
    description: "Leadership professionals who need to perform at their best, every single day.",
    icon: "👔",
  },
  {
    title: "Athletes",
    description: "Competitive individuals who understand that premium hydration is foundational to performance.",
    icon: "🏆",
  },
  {
    title: "Travelers",
    description: "Frequent travelers who need reliable wellness support across time zones and climates.",
    icon: "✈️",
  },
  {
    title: "Wellness Enthusiasts",
    description: "Health-conscious individuals who accept nothing less than the best for their bodies.",
    icon: "🌿",
  },
  {
    title: "High Performance Professionals",
    description: "Those who operate at the highest levels and demand premium wellness solutions.",
    icon: "⭐",
  },
];

export function WhoUses() {
  return (
    <AnimatedSection className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            Who Uses <span className="text-[#D4AF37]">Quantum Cure</span>?
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            From boardrooms to training grounds, Quantum Cure is the choice of high performers worldwide.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user, i) => (
            <motion.div
              key={user.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Card hover className="text-center h-full">
                <span className="text-4xl block mb-4">{user.icon}</span>
                <h3 className="text-lg font-semibold text-white mb-2">{user.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{user.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
