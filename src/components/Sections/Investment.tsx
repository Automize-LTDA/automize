import React from "react";
import { ArrowRight, Globe, Settings, Cpu } from "lucide-react";

export const Investment: React.FC = () => {
  const categories = [
    {
      title: "Presença digital",
      icon: Globe,
      purpose: "Para empresas que precisam posicionar sua marca com alto nível visual e gerar contatos de clientes.",
      details: ["Sites institucionais premium", "Landing pages de conversão", "SEO técnico estruturado", "Experiência mobile impecável"],
    },
    {
      title: "Operação digital",
      icon: Settings,
      purpose: "Para empresas que precisam organizar dados operacionais, múltiplos usuários e simplificar fluxos de trabalho.",
      details: ["Sistemas administrativos customizados", "Dashboards e indicadores visuais", "Bancos de dados seguros", "Painéis de controle de permissões"],
    },
    {
      title: "Automação integrada",
      icon: Cpu,
      purpose: "Para empresas que querem conectar ferramentas distintas, automatizar mensagens e eliminar planilhas manuais.",
      details: ["Integrações via WhatsApp Business", "Notificações e e-mails automáticos", "Sincronização de ERP/CRM", "Webhooks e tarefas em background"],
    },
  ];

  return (
    <section className="relative py-12 md:py-16 overflow-hidden z-10 border-b border-grid-line bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 md:mb-12">
          <div className="lg:col-span-7 text-left">
            <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
              //DIRETRIZ DE INVESTIMENTO
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] max-w-lg">
              Cada projeto começa com um problema específico.
            </h2>
          </div>
          <div className="lg:col-span-5 text-left lg:pt-2">
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Sistemas e automações não possuem preços genéricos pré-definidos porque envolvem níveis de complexidade, design e integrações distintas. Apresentamos três faixas operacionais apenas como direcionamento estratégico.
            </p>
          </div>
        </div>

        {/* Investment categories (3-column, clean asymmetric look) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-bg-primary border border-grid-line p-6 md:p-8 flex flex-col justify-between items-start text-left min-h-[340px]"
              >
                <div className="space-y-4">
                  <span className="w-10 h-10 bg-surface border border-grid-line flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display font-bold text-lg md:text-xl text-text-primary">
                    {cat.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                    {cat.purpose}
                  </p>
                </div>

                <div className="border-t border-grid-line w-full pt-4 mt-6">
                  <span className="text-[9px] font-mono text-tech-blue uppercase tracking-widest block mb-2.5">
                    Entregas comuns:
                  </span>
                  <ul className="space-y-1.5 text-xs text-text-primary font-medium">
                    {cat.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-accent"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom estimate CTA */}
        <div className="flex flex-col items-center justify-center gap-4 text-center mt-12 border border-grid-line p-6 md:p-8 bg-surface/30 max-w-4xl mx-auto">
          <p className="text-sm md:text-base font-medium text-text-primary">
            Quer entender qual categoria melhor se adapta ao momento da sua empresa e receber um orçamento detalhado?
          </p>
          <a
            href="#precos"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300"
          >
            Simular orçamento virtual
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
