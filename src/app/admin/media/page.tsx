"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminMedia() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold font-[Cinzel] text-white">Media Library</h1>
          <Button variant="gold" size="sm">Upload Media</Button>
        </div>
        <Card className="p-12 text-center">
          <p className="text-zinc-500">Upload images, videos, and banners for your store.</p>
        </Card>
      </div>
    </div>
  );
}
