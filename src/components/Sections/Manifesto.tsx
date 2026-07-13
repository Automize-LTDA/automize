import React from "react";

export const Manifesto: React.FC = () => {
  const principles = [
    {
      num: "01",
      title: "Estratégia antes da interface",
      desc: "Cada tela nasce de um objetivo comercial e operacional claro. Não criamos layouts baseados apenas em gosto estético; projetamos para guiar o usuário rumo à conversão.",
    },
    {
      num: "02",
      title: "Tecnologia com função",
      desc: "Nenhuma ferramenta, biblioteca ou linha de código é utilizada apenas para parecer moderna. Toda escolha técnica visa velocidade, segurança e utilidade para o negócio.",
    },
    {
      num: "03",
      title: "Estrutura para evoluir",
      desc: "O projeto é pensado para crescer junto com a sua empresa. Nossos sistemas modulares permitem adicionar integrações e funções futuras sem precisar refazer o trabalho do zero.",
    },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden z-10 border-b border-grid-line bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Asymmetrical Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 md:mb-24">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-mono text-tech-blue uppercase tracking-widest block mb-4">
              // POSICIONAMENTO ESTRATÉGICO
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] max-w-2xl">
              Não entregamos apenas páginas. <br className="hidden sm:inline" />
              Construímos operações digitais.
            </h2>
          </div>
          <div className="lg:col-span-5 pt-2">
            <p className="text-base md:text-lg text-text-secondary leading-relaxed">
              Um projeto bonito chama atenção. Um projeto bem estruturado também organiza processos, reduz retrabalho, captura oportunidades e transforma dados em decisões. É nesse ponto exato que a Automize trabalha.
            </p>
          </div>
        </div>

        {/* Three Principles Row - Editorial Grid (No Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-t border-grid-line pt-12 md:pt-16">
          {principles.map((p, idx) => (
            <div key={idx} className="flex flex-col items-start gap-4">
              <span className="font-mono text-3xl md:text-4xl font-bold text-accent tracking-tighter">
                {p.num}
              </span>
              <div className="space-y-2">
                <h3 className="font-display font-medium text-lg md:text-xl text-text-primary">
                  {p.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
