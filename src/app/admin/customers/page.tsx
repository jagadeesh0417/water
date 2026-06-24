"use client";

import { Card } from "@/components/ui/card";

export default function AdminCustomers() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold font-[Cinzel] text-white mb-8">Customers</h1>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left p-4 text-zinc-400 font-medium">Name</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Email</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Orders</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Total Spent</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800/50">
                  <td className="p-4 text-white">John Doe</td>
                  <td className="p-4 text-zinc-300">john@example.com</td>
                  <td className="p-4 text-zinc-300">3</td>
                  <td className="p-4 text-zinc-300">$149.97</td>
                  <td className="p-4 text-zinc-300">Dec 1, 2024</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
