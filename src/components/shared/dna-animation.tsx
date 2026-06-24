"use client";

import { useEffect, useRef } from "react";

export function DNAAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    resize();

    let time = 0;
    const pairs = 20;
    const amplitude = 60;
    const frequency = 0.02;
    const verticalSpacing = 22;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      const centerX = canvas.width / 2;
      const visiblePairs = Math.min(pairs, Math.floor(canvas.height / verticalSpacing));
      const totalHeight = visiblePairs * verticalSpacing;
      const startY = (canvas.height - totalHeight) / 2;

      for (let i = 0; i < visiblePairs; i++) {
        const y = startY + i * verticalSpacing;
        const offset = Math.sin(i * frequency + time) * amplitude;
        const x1 = centerX - 40 + offset;
        const x2 = centerX + 40 - offset;

        const gradient = ctx.createLinearGradient(x1, y, x2, y);
        gradient.addColorStop(0, "rgba(212, 175, 55, 0.4)");
        gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.7)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0.4)");

        ctx.beginPath();
        ctx.arc(x1, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x2, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        if (i < visiblePairs - 1) {
          const nextY = startY + (i + 1) * verticalSpacing;
          ctx.beginPath();
          ctx.moveTo(x1, y + 3);
          ctx.lineTo(x2 + 3, nextY);
          ctx.strokeStyle = "rgba(212, 175, 55, 0.15)";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x2, y + 3);
          ctx.lineTo(x1 + 3, nextY);
          ctx.strokeStyle = "rgba(212, 175, 55, 0.15)";
          ctx.stroke();
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
