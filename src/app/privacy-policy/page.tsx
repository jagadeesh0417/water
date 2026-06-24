import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold font-[Cinzel] text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-invert prose-zinc max-w-none space-y-6 text-zinc-400">
          <p>Last updated: January 2025</p>
          <h2 className="text-white text-xl font-semibold">Information We Collect</h2>
          <p>We collect information you provide directly, including name, email address, shipping address, and payment information when you make a purchase or contact us.</p>
          <h2 className="text-white text-xl font-semibold">How We Use Your Information</h2>
          <p>We use your information to process orders, provide customer support, send order updates, and improve our services. We never sell your personal information to third parties.</p>
          <h2 className="text-white text-xl font-semibold">Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information. All payment transactions are encrypted using SSL technology.</p>
          <h2 className="text-white text-xl font-semibold">Contact</h2>
          <p>For privacy-related inquiries, contact us at support@quantumcure.com.</p>
        </div>
      </div>
    </div>
  );
}
