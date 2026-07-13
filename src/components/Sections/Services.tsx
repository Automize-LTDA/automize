import React from "react";
import { ServiceList } from "../Interactive/ServiceList";

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="relative py-12 md:py-16 overflow-hidden z-10 border-b border-grid-line bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-8 md:mb-12 max-w-xl text-left">
          <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
            // NOSSAS CAPACIDADES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            O que podemos colocar em movimento
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            De interfaces rápidas que encantam clientes a fluxos invisíveis que economizam horas de trabalho manual todos os dias. Descubra nosso escopo.
          </p>
        </div>

        {/* Interactive Service List */}
        <ServiceList />
      </div>
    </section>
  );
};
