"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminTestimonials() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold font-[Cinzel] text-white">Testimonials</h1>
          <Button variant="gold" size="sm">Add Testimonial</Button>
        </div>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left p-4 text-zinc-400 font-medium">Name</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Content</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Rating</th>
                  <th className="text-left p-4 text-zinc-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800/50">
                  <td className="p-4 text-white">Sarah M.</td>
                  <td className="p-4 text-zinc-300 max-w-md truncate">Amazing product!...</td>
                  <td className="p-4 text-[#D4AF37]">★★★★★</td>
                  <td className="p-4 space-x-2">
                    <button className="text-[#D4AF37] hover:underline">Edit</button>
                    <button className="text-red-400 hover:underline">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
