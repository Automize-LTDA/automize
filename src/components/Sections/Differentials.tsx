import React from "react";

export const Differentials: React.FC = () => {
  const diffs = [
    { label: "Modelo de Negócio", text: "Cada linha de código é alinhada às suas metas comerciais e operacionais." },
    { label: "Exclusividade Total", text: "Arquitetura e design projetados sob medida para cada marca, sem templates." },
    { label: "Transparência de Código", text: "Comunicação clara e documentação técnica organizada desde o primeiro dia." },
    { label: "Preparado para Escala", text: "Sistemas modulares prontos para receber novos recursos e integrações." },
    { label: "Responsividade Nativa", text: "Experiência perfeita em telas móveis e desktop concebida desde o início." },
    { label: "Performance Grade A", text: "Foco absoluto em velocidade de carregamento, usabilidade e SEO técnico." },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden z-10 border-b border-grid-line bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column - Large Typography */}
          <div className="lg:col-span-5 text-left">
            <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
              // NOSSO DIFERENCIAL
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-6 max-w-sm">
              Tecnologia sob medida. <br />
              Sem complexidade desnecessária.
            </h2>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-sm">
              Não criamos sistemas difíceis de operar ou lotados de ferramentas que você nunca usará. Focamos em soluções limpas, rápidas e úteis para a sua rotina empresarial.
            </p>
          </div>

          {/* Right Column - Large Sentences (No generic Cards) */}
          <div className="lg:col-span-7 border-t border-grid-line divide-y divide-grid-line text-left">
            {diffs.map((diff, idx) => (
              <div key={idx} className="py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 group">
                <span className="font-mono text-xs text-tech-blue uppercase tracking-widest w-48 shrink-0">
                  {diff.label}
                </span>
                <p className="text-base md:text-lg text-text-primary font-medium leading-snug group-hover:text-accent transition-colors duration-200">
                  {diff.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
