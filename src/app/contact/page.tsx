import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Quantum Cure team. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[Cinzel] text-white">
            Contact <span className="text-[#D4AF37]">Us</span>
          </h1>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-2 gap-12">
          <ContactForm />
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Contact Information</h3>
              <div className="space-y-4 text-zinc-400">
                <p>Email: support@quantumcure.com</p>
                <p>Phone: +1 (800) QUANTUM</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
              <div className="flex gap-4">
                {["Instagram", "Twitter", "Facebook", "YouTube"].map(social => (
                  <a
                    key={social}
                    href="#"
                    className="text-zinc-500 hover:text-[#D4AF37] transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
