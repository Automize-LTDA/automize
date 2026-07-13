import React from "react";
import { BeforeAfter } from "../Interactive/BeforeAfter";

export const Comparison: React.FC = () => {
  return (
    <section id="comparacao" className="relative py-20 md:py-28 overflow-hidden z-10 border-b border-grid-line bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 max-w-xl text-left">
          <span className="text-[10px] font-mono text-tech-blue uppercase tracking-widest block mb-4">
            // COMPARAÇÃO DE DESEMPENHO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            Automação começa onde o trabalho trava.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            Elimine gargalos operacionais. Veja a diferença entre uma operação sobrecarregada de processos manuais e uma estrutura conectada pela Automize.
          </p>
        </div>

        {/* Before After interactive component */}
        <BeforeAfter />
      </div>
    </section>
  );
};
