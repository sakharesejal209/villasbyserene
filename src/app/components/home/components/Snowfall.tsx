"use client";

import { useEffect, useRef } from "react";

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    // Respect reduced-motion preference
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) return;

    let animationId: number;
    let width = 0;
    let height = 0;

    // Fewer particles on mobile for better performance
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 35 : 50;

    // Create snow particles
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2 + 0.7,
      speed: Math.random() * 0.7 + 0.3,
      drift: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.5 + 0.25,

      // 75% round particles, 25% snowflakes
      type: Math.random() > 0.75 ? "snowflake" : "circle",
    }));

    // Resize canvas
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Draw a six-point snowflake
    const drawSnowflake = (
      x: number,
      y: number,
      size: number,
      opacity: number,
    ) => {
      ctx.save();

      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
      ctx.lineWidth = 0.7;
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);

        ctx.beginPath();

        // Main branch
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -size);

        // Small branches
        ctx.moveTo(0, -size * 0.55);
        ctx.lineTo(-size * 0.3, -size * 0.8);

        ctx.moveTo(0, -size * 0.55);
        ctx.lineTo(size * 0.3, -size * 0.8);

        ctx.stroke();
      }

      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      flakes.forEach((flake) => {
        if (flake.type === "snowflake") {
          // Draw snowflake
          drawSnowflake(flake.x, flake.y, flake.radius * 2.5, flake.opacity);
        } else {
          // Draw round snow particle
          ctx.beginPath();

          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

          ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
          ctx.fill();
        }

        // Move particles
        flake.y += flake.speed;
        flake.x += flake.drift;

        // Reset when particle reaches bottom
        if (flake.y > height + 5) {
          flake.y = -5;
          flake.x = Math.random() * width;
        }

        // Keep particles within horizontal bounds
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
      });

      animationId = requestAnimationFrame(animate);
    };

    // Pause animation when tab is inactive
    const handleVisibility = () => {
      cancelAnimationFrame(animationId);

      if (!document.hidden) {
        animate();
      }
    };

    // Initialize
    resize();
    animate();

    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", handleVisibility);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", resize);

      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}
