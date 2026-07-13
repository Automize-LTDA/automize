import React from "react";
import { Search, Compass, Eye, Cpu, Rocket } from "lucide-react";

export const Process: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Diagnóstico",
      icon: Search,
      desc: "Entendimento aprofundado do seu modelo de negócio, gargalos operacionais, objetivos comerciais, comportamento dos usuários e processos manuais atuais.",
    },
    {
      num: "02",
      title: "Estratégia",
      icon: Compass,
      desc: "Definição do escopo técnico, arquitetura de dados, fluxos de automação, integrações necessárias, jornada de conversão e prioridades do projeto.",
    },
    {
      num: "03",
      title: "Prototipação",
      icon: Eye,
      desc: "Criação da experiência visual (UI/UX) das telas essenciais para validação de fluxogramas e usabilidade antes do início do desenvolvimento do código.",
    },
    {
      num: "04",
      title: "Desenvolvimento",
      icon: Cpu,
      desc: "Construção do frontend responsivo em React e TypeScript, codificação de APIs, configuração de webhooks de automação, testes de latência e otimização SEO.",
    },
    {
      num: "05",
      title: "Evolução",
      icon: Rocket,
      desc: "Publicação do sistema em nuvem, acompanhamento das métricas de performance e suporte contínuo para implementação de novos módulos operacionais.",
    },
  ];

  return (
    <section id="processo" className="relative py-20 md:py-28 overflow-hidden z-10 border-b border-grid-line bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-xl text-left">
          <span className="text-[10px] font-mono text-tech-blue uppercase tracking-widest block mb-4">
            // METODOLOGIA DE ENTREGA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            Do problema ao sistema.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            Uma linha de execução precisa e transparente para garantir que cada tela atenda a objetivos comerciais e operacionais práticos.
          </p>
        </div>

        {/* Process Roadmap layout */}
        <div className="relative pl-8 md:pl-12 max-w-4xl mx-auto space-y-12">
          {/* Central timeline line */}
          <div className="absolute left-[15px] md:left-[23px] top-2 bottom-2 w-[1px] bg-grid-line"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative text-left group">
                {/* Visual marker */}
                <div className="absolute left-[-32px] md:left-[-44px] top-1.5 w-[17px] h-[17px] md:w-[23px] md:h-[23px] bg-bg-secondary border border-grid-line group-hover:border-accent flex items-center justify-center transition-all duration-300">
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-text-secondary group-hover:bg-accent transition-colors duration-300"></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pl-4 md:pl-6">
                  {/* Step metadata */}
                  <div className="md:col-span-4 flex items-center gap-3">
                    <span className="font-mono text-xs text-accent uppercase tracking-wider">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-tech-blue shrink-0" />
                    <h3 className="font-display font-bold text-lg md:text-xl text-text-primary">
                      {step.title}
                    </h3>
                  </div>

                  {/* Step description */}
                  <div className="md:col-span-8">
                    <p className="text-sm md:text-base text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors duration-200">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
