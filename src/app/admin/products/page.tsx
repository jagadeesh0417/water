"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminProducts() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold font-[Cinzel] text-white">Products</h1>
          <Button variant="gold" size="sm">Add Product</Button>
        </div>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left p-4 text-zinc-400 font-medium">Product</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Price</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Stock</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Status</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800/50">
                  <td className="p-4 text-white">Quantum Cure™</td>
                  <td className="p-4 text-zinc-300">$49.99</td>
                  <td className="p-4 text-zinc-300">In Stock</td>
                  <td className="p-4"><span className="text-green-500">Active</span></td>
                  <td className="p-4"><button className="text-[#D4AF37] hover:underline">Edit</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
