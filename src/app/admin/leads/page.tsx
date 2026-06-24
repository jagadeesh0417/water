"use client";

import { Card } from "@/components/ui/card";
import { useState } from "react";

const tabs = [
  { id: "contact", label: "Contact Messages" },
  { id: "distributor", label: "Distributor Applications" },
];

export default function AdminLeads() {
  const [activeTab, setActiveTab] = useState("contact");

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold font-[Cinzel] text-white mb-8">Leads</h1>

        <div className="flex gap-4 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[#D4AF37] text-black"
                  : "bg-zinc-900 text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left p-4 text-zinc-400 font-medium">Name</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Email</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Subject</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Date</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800/50">
                  <td className="p-4 text-white">Jane Smith</td>
                  <td className="p-4 text-zinc-300">jane@example.com</td>
                  <td className="p-4 text-zinc-300">Wholesale Inquiry</td>
                  <td className="p-4 text-zinc-300">Jan 20, 2025</td>
                  <td className="p-4"><span className="text-yellow-500">New</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
