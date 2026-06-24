"use client";

import { StarRating } from "@/components/shared/star-rating";
import { AnimatedSection } from "@/components/shared/animated-section";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Wellness Entrepreneur",
    content: "Quantum Cure has completely transformed my hydration routine. I feel more focused, energized, and balanced throughout the day.",
    rating: 5,
  },
  {
    name: "James K.",
    role: "Tech Executive",
    content: "As someone who travels constantly, finding a reliable wellness product was crucial. Quantum Cure delivers exceptional quality wherever I go.",
    rating: 5,
  },
  {
    name: "Maria R.",
    role: "Professional Athlete",
    content: "The difference in my recovery and performance since switching to Quantum Cure is remarkable. This isn't just water - it's advanced wellness.",
    rating: 5,
  },
  {
    name: "David L.",
    role: "Wellness Coach",
    content: "I recommend Quantum Cure to all my clients. The fulvic mineral content and alkaline formulation set it apart from everything else on the market.",
    rating: 4,
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  return (
    <AnimatedSection className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[Cinzel] text-white">
            What Our <span className="text-[#D4AF37]">Community</span> Says
          </h2>
        </div>

        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <StarRating rating={testimonials[current].rating} />
              <blockquote className="mt-6 text-xl sm:text-2xl text-zinc-200 leading-relaxed italic">
                &ldquo;{testimonials[current].content}&rdquo;
              </blockquote>
              <div className="mt-8">
                <p className="text-white font-semibold">{testimonials[current].name}</p>
                <p className="text-sm text-zinc-500">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all",
                i === current ? "bg-[#D4AF37] w-8" : "bg-zinc-700 hover:bg-zinc-500"
              )}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
