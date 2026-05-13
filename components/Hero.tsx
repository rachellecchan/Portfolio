"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle animated particle field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.4 + 0.1,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(107,158,128,${p.o})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#FAFAF8]">
      {/* Animated particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#1A1A28 1px,transparent 1px),linear-gradient(90deg,#1A1A28 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Accent blob top-right */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, #6B9E80, transparent)" }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-[0.05] blur-3xl"
        style={{ background: "radial-gradient(circle, #C4856A, transparent)" }} />

      <div className="relative max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#6B9E80]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] font-medium">
                Portfolio — 2026
              </p>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-none text-[#1A1A28] mb-8 whitespace-nowrap">
              PORT<span className="text-[#6B9E80]">FOLIO</span>
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-[#6B9E80] to-transparent" />
            </div>

            <p className="text-sm tracking-[0.08em] uppercase text-[#1A1A28] font-medium mb-3">
              Professional Experience & Project Portfolio
            </p>
            <p className="text-sm text-[#8A8A85] leading-relaxed max-w-sm">
              A concise showcase of my academic background, work experience, projects, and skills across healthcare, finance, and strategy.
            </p>

            <div className="mt-10 flex gap-4">
              <a
                href="/#experience"
                className="inline-block px-7 py-3 bg-[#1A1A28] text-white text-xs tracking-[0.2em] uppercase hover:bg-[#6B9E80] transition-colors duration-300"
              >
                View Work
              </a>
              <a
                href="/#contact"
                className="inline-block px-7 py-3 border border-[#E0DAD0] text-[#1A1A28] text-xs tracking-[0.2em] uppercase hover:border-[#6B9E80] hover:text-[#6B9E80] transition-colors duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-6 flex items-center gap-3">
          <div className="w-8 h-px bg-[#6B9E80]" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#8A8A85]">Scroll</span>
          <div className="w-4 h-px bg-[#E0DAD0]" />
        </div>
      </div>

      {/* Vertical side label */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-[#6B9E80]" />
        <span
          className="text-[9px] tracking-[0.4em] uppercase text-[#6B9E80]"
          style={{ writingMode: "vertical-rl" }}
        >
          Chan Sze Huen
        </span>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-[#6B9E80]" />
      </div>
    </section>
  );
}
