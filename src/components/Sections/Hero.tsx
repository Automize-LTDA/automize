import React, { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

// ─── Aurora Background Component ──────────────────────────────────────────────
// Uses CSS keyframes for all automatic animation (no rAF needed for that).
// JS rAF is used ONLY for smooth mouse parallax interpolation.
// Single rAF loop, pauses on hidden tab, disabled on mobile & reduced-motion.

const HeroAurora: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Disable parallax on touch devices
    if (window.matchMedia("(max-width: 768px)").matches) return;
    if ("ontouchstart" in window) return;

    const container = containerRef.current;
    if (!container) return;

    // Target x/y mouse position (normalized -1 to 1)
    let targetX = 0;
    let targetY = 0;
    // Current interpolated position
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let isVisible = true;

    // Each blob gets a different parallax depth (multiplier)
    const blobs = container.querySelectorAll<HTMLElement>(".ha-blob");
    const depths = [0.014, 0.022, 0.010, 0.018, 0.008]; // subtle & varied

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      // Normalize to -1..1 relative to hero center
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleMouseLeave = () => {
      // Smoothly return to origin
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      if (!isVisible) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Lerp — smooth interpolation (lower = smoother/slower)
      const ease = 0.04;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      blobs.forEach((blob, i) => {
        const d = depths[i] ?? 0.012;
        const ox = currentX * d * window.innerWidth;
        const oy = currentY * d * window.innerHeight;
        // Only transform — never layout properties
        blob.style.transform = `translate(${ox}px, ${oy}px)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-aurora-stage"
      aria-hidden="true"
    >
      {/* Deep base gradient — never moves */}
      <div className="ha-base" />

      {/* Organic blob 1 — large green left */}
      <div className="ha-blob ha-blob-1" />
      {/* Organic blob 2 — mid green upper-right */}
      <div className="ha-blob ha-blob-2" />
      {/* Organic blob 3 — deep blue-teal right edge */}
      <div className="ha-blob ha-blob-3" />
      {/* Organic blob 4 — accent lime lower-left edge */}
      <div className="ha-blob ha-blob-4" />
      {/* Organic blob 5 — dark green top-center, behind title */}
      <div className="ha-blob ha-blob-5" />
    </div>
  );
};

// ─── Hero Section ──────────────────────────────────────────────────────────────
export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden z-10 border-b border-grid-line isolate">
      <HeroAurora />

      {/* Decorative horizontal axis line */}
      <div className="absolute top-[40%] left-0 w-full h-[1px] bg-grid-line z-[2]" />

      {/* Content — always above the aurora */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-[3]">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-6 max-w-3xl mx-auto text-center">
            Seu negócio não precisa de mais tarefas. <br />
            Precisa de um{" "}
            <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-4">
              sistema.
            </span>
          </h1>

          {/* Supporting copy */}
          <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-8 max-w-2xl mx-auto text-center">
            A Automize projeta sites, plataformas e automações personalizadas para empresas que querem vender melhor, reduzir processos manuais e operar com mais inteligência.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6">
            <a
              href="#precos"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 shadow-[0_0_15px_rgba(182,255,59,0.25)]"
            >
              Solicitar orçamento
              <ArrowUpRight className="w-4.5 h-4.5" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-text-primary bg-transparent hover:bg-surface border border-grid-line hover:border-text-secondary/50 transition-all duration-300"
            >
              Explorar projetos
              <ArrowDown className="w-4.5 h-4.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
