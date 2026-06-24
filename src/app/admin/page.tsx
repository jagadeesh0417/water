"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";

const stats = [
  { label: "Total Revenue", value: "$24,890", change: "+12.5%", positive: true },
  { label: "Orders", value: "347", change: "+8.2%", positive: true },
  { label: "Customers", value: "1,249", change: "+15.3%", positive: true },
  { label: "Visitors", value: "12,847", change: "+5.7%", positive: true },
];

const quickLinks = [
  { href: "/admin/products", label: "Products", icon: "📦" },
  { href: "/admin/orders", label: "Orders", icon: "📋" },
  { href: "/admin/customers", label: "Customers", icon: "👥" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "⭐" },
  { href: "/admin/leads", label: "Leads", icon: "📨" },
  { href: "/admin/media", label: "Media", icon: "🖼️" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold font-[Cinzel] text-white">Dashboard</h1>
          <Link href="/" className="text-sm text-zinc-500 hover:text-[#D4AF37]">
            View Site →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <Card key={stat.label}>
              <p className="text-sm text-zinc-500">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              <p className={`text-xs mt-1 ${stat.positive ? "text-green-500" : "text-red-500"}`}>
                {stat.change} vs last month
              </p>
            </Card>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map(link => (
            <Link key={link.href} href={link.href}>
              <Card hover className="flex items-center gap-4">
                <span className="text-2xl">{link.icon}</span>
                <span className="text-white font-medium">{link.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
