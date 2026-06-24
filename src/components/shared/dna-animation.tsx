"use client";

import { useEffect, useRef } from "react";

export function DNAAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = 400;

    let time = 0;
    const pairs = 16;
    const amplitude = 60;
    const frequency = 0.02;
    const verticalSpacing = 22;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      const centerX = canvas.width / 2;
      const startY = (canvas.height - pairs * verticalSpacing) / 2;

      for (let i = 0; i < pairs; i++) {
        const y = startY + i * verticalSpacing;
        const offset = Math.sin(i * frequency + time) * amplitude;
        const x1 = centerX - 40 + offset;
        const x2 = centerX + 40 - offset;

        const gradient = ctx.createLinearGradient(x1, y, x2, y);
        gradient.addColorStop(0, "rgba(212, 175, 55, 0.6)");
        gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.9)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0.6)");

        ctx.beginPath();
        ctx.arc(x1, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x2, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        if (i < pairs - 1) {
          const nextY = startY + (i + 1) * verticalSpacing;
          ctx.beginPath();
          ctx.moveTo(x1, y + 4);
          ctx.lineTo(x2 + 4, nextY);
          ctx.strokeStyle = "rgba(212, 175, 55, 0.2)";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x2, y + 4);
          ctx.lineTo(x1 + 4, nextY);
          ctx.strokeStyle = "rgba(212, 175, 55, 0.2)";
          ctx.stroke();
        }
      }

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-[400px]" />;
}
