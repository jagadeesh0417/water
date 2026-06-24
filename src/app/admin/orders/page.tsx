"use client";

import { Card } from "@/components/ui/card";

export default function AdminOrders() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold font-[Cinzel] text-white mb-8">Orders</h1>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left p-4 text-zinc-400 font-medium">Order ID</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Customer</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Total</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Status</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800/50">
                  <td className="p-4 text-white">QC-001</td>
                  <td className="p-4 text-zinc-300">John Doe</td>
                  <td className="p-4 text-zinc-300">$49.99</td>
                  <td className="p-4"><span className="text-yellow-500">Processing</span></td>
                  <td className="p-4 text-zinc-300">Jan 15, 2025</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
