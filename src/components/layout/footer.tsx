import Link from "next/link";

const footerLinks = {
  Shop: [
    { href: "/product", label: "Quantum Cure" },
    { href: "/science", label: "The Science" },
    { href: "/faq", label: "FAQ" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/distributor", label: "Distributor Program" },
  ],
  Support: [
    { href: "/shipping", label: "Shipping Policy" },
    { href: "/refund", label: "Refund Policy" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-bold font-[Cinzel] text-[#D4AF37] tracking-wider">
              QUANTUM<span className="text-white"> CURE</span>
              <span className="text-[8px] align-super text-[#D4AF37]">™</span>
            </Link>
            <p className="mt-4 text-sm text-zinc-500 leading-relaxed max-w-xs">
              Premium Alkaline Black Water infused with Fulvic Minerals and 77 Naturally Occurring Trace Elements.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-zinc-500 hover:text-[#D4AF37] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © 2025 Quantum Health. All rights reserved. Quantum Cure™ is a trademark of Quantum Health.
          </p>
          <div className="flex items-center gap-4">
            {["Instagram", "Twitter", "Facebook", "YouTube"].map(social => (
              <a
                key={social}
                href="#"
                className="text-zinc-600 hover:text-[#D4AF37] transition-colors text-xs"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
