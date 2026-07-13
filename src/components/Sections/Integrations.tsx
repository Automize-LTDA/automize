import React from "react";
import { MessageSquare, CreditCard, Cpu, Bell, Users, Database, Link2 } from "lucide-react";

interface IntegrationItem {
  name: string;
  category: string;
  useCase: string;
  technicalTag: string;
  icon: React.ComponentType<any>;
}

export const Integrations: React.FC = () => {
  const integrationsList: IntegrationItem[] = [
    {
      name: "WhatsApp Business API",
      category: "Atendimento & Notificações",
      useCase: "Disparo automático de confirmações de compras, lembretes de agendamentos e chatbots inteligentes de triagem de suporte.",
      technicalTag: "Official Cloud API",
      icon: MessageSquare,
    },
    {
      name: "Gateways de Pagamento",
      category: "Faturamento & Cobrança",
      useCase: "Integração com Stripe, Asaas e Mercado Pago para geração de Pix copia-e-cola, faturas em PDF e conciliação bancária automática no ERP.",
      technicalTag: "Webhooks & REST API",
      icon: CreditCard,
    },
    {
      name: "Plataformas de CRM",
      category: "Comercial & Vendas",
      useCase: "Sincronização imediata de novos leads coletados em landing pages com Hubspot, Pipedrive e ActiveCampaign para ação rápida de vendas.",
      technicalTag: "Bidirectional Sync",
      icon: Users,
    },
    {
      name: "Orquestradores de Fluxos",
      category: "Automação Interna",
      useCase: "Uso do n8n e Make para centralizar e conectar ferramentas legadas, sincronizar bancos de dados e orquestrar rotinas sem intervenção humana.",
      technicalTag: "n8n / Make Engines",
      icon: Cpu,
    },
    {
      name: "Comunicação e Alertas",
      category: "Operações & Monitoramento",
      useCase: "Notificações instantâneas em canais do Slack ou Discord sempre que uma nova venda for aprovada ou um sistema registrar instabilidade.",
      technicalTag: "Realtime Webhooks",
      icon: Bell,
    },
    {
      name: "Google Workspace & Planilhas",
      category: "Gestão & Dados",
      useCase: "Consolidação de dados operacionais e relatórios do banco de dados em planilhas do Google Sheets para análise e exportação rápida.",
      technicalTag: "Google Sheets API",
      icon: Database,
    },
  ];

  return (
    <section id="integracoes" className="relative py-12 md:py-16 overflow-hidden z-10 border-b border-grid-line bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 md:mb-16">
          <div className="lg:col-span-7 text-left">
            <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
              // INTEGRAÇÕES OPERACIONAIS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] max-w-xl">
              Conectamos sua operação às ferramentas que você já usa.
            </h2>
          </div>
          <div className="lg:col-span-5 text-left lg:pt-2">
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Elimine o retrabalho de copiar e colar informações. Integramos as principais APIs e sistemas do mercado para automatizar a troca de dados entre seus departamentos de forma rápida, segura e invisível.
            </p>
          </div>
        </div>

        {/* Integrations Grid (3 columns, very clean borders) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-grid-line">
          {integrationsList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="border-r border-b border-grid-line p-6 md:p-8 flex flex-col justify-between items-start text-left min-h-[260px] group hover:bg-surface/10 transition-colors duration-300"
              >
                <div className="space-y-4 w-full">
                  {/* Category & Tag */}
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 bg-surface border border-grid-line flex items-center justify-center text-accent">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[9px] font-mono text-tech-blue uppercase tracking-wider">
                      {item.technicalTag}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-display font-bold text-lg text-text-primary group-hover:text-accent transition-colors duration-200">
                      {item.name}
                    </h3>
                    <span className="text-[10px] font-mono text-text-secondary/70 block mt-1 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-3">
                      {item.useCase}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-[9px] font-mono text-accent/50 group-hover:text-accent transition-colors">
                  <Link2 className="w-3 h-3" />
                  <span>CONEXÃO ATIVA</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
