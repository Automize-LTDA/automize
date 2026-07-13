import React, { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (
      window.matchMedia("(max-width: 768px)").matches || 
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 35;
      const y = (clientY - window.innerHeight / 2) / 35;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden z-10 border-b border-grid-line">
      {/* Decorative background horizontal axis line */}
      <div className="absolute top-[40%] left-0 w-full h-[1px] bg-grid-line z-[2]"></div>

      {/* Background Animated & Parallax Tech Effects */}
      <div 
        className="hero-background-effects" 
        aria-hidden="true"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          transition: "transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
        }}
      >
        <div className="hero-grid" />
        <span className="hero-glow hero-glow-one" />
        <span className="hero-glow hero-glow-two" />
        <span className="hero-scanline" />
        <span className="hero-particles" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-[3]">
        {/* Centered layout wrapper */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">


          {/* Centered title layout */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-6 max-w-3xl mx-auto text-center">
            Seu negócio não precisa de mais tarefas. <br />
            Precisa de um{" "}
            <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-4">
              sistema.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-8 max-w-2xl mx-auto text-center">
            A Automize projeta sites, plataformas e automações personalizadas para empresas que querem vender melhor, reduzir processos manuais e operar com mais inteligência.
          </p>

          {/* Centered CTA Actions */}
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
