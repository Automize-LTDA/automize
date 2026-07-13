import React from "react";
import { FlowSimulator } from "../Interactive/FlowSimulator";

export const Simulator: React.FC = () => {
  return (
    <section id="simulador" className="relative py-20 md:py-28 overflow-hidden z-10 border-b border-grid-line bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 max-w-xl text-left">
          <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
            // SIMULADOR DE AUTOMATIZAÇÃO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            Descubra o que pode ser automatizado.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            Selecione uma área operacional abaixo para ver as etapas manuais transformadas em um pipeline digital instantâneo.
          </p>
        </div>

        {/* Interactive Flow Simulator */}
        <FlowSimulator />
      </div>
    </section>
  );
};
