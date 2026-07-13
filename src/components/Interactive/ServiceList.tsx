import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesData } from "../../data/services";
import { ArrowRight, ChevronRight, Layout, Zap, Database, BarChart3, MessageSquareCode, ShoppingBag } from "lucide-react";

export const ServiceList: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("sites-estrategicos");

  // Render mock visual elements corresponding to services
  const renderPreview = (id: string) => {
    switch (id) {
      case "sites-estrategicos":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-4 border border-grid-line font-mono text-[10px]">
            <div className="flex items-center justify-between border-b border-grid-line pb-2 mb-2">
              <span className="text-text-primary font-bold">AUTOMIZE.CORP</span>
              <div className="flex gap-2 text-[8px] text-text-secondary">
                <span>SOBRE</span><span>PRODUTOS</span><span>CONTATO</span>
              </div>
            </div>
            <div className="my-auto space-y-2">
              <div className="h-1.5 w-[75%] bg-accent/30 rounded-none"></div>
              <div className="h-1.5 w-[90%] bg-accent rounded-none"></div>
              <div className="h-1.5 w-[50%] bg-text-secondary/40 rounded-none"></div>
            </div>
            <div className="flex items-center justify-between border-t border-grid-line pt-2 text-[8px] text-text-secondary">
              <span>ESTRATÉGIA UX</span>
              <span className="text-accent">100% RESPONSIVO</span>
            </div>
          </div>
        );
      case "landing-pages":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-4 border border-grid-line font-mono text-[10px]">
            <div className="text-center font-bold text-accent text-xs">PÁGINA DE VENDAS</div>
            <div className="space-y-2 my-auto">
              <div className="text-center text-[8px] text-text-secondary">DOR ➔ SOLUÇÃO ➔ AÇÃO</div>
              <div className="h-6 border border-grid-line bg-surface flex items-center justify-between px-2 text-[8px] text-text-secondary">
                <span>contato@email.com</span>
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-ping"></span>
              </div>
              <div className="h-6 bg-accent text-bg-primary font-bold text-center flex items-center justify-center text-[9px]">
                QUERO AUTOMATIZAR
              </div>
            </div>
            <div className="text-center text-[8px] text-tech-blue">
              Conversão Média: +24.8%
            </div>
          </div>
        );
      case "sistemas-personalizados":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-4 border border-grid-line font-mono text-[9px]">
            <div className="flex justify-between items-center border-b border-grid-line pb-2 mb-2">
              <span className="text-text-primary font-bold">OPERATIONAL_DB</span>
              <span className="text-accent text-[8px] px-1.5 py-0.5 border border-accent/20">ROUTING_OK</span>
            </div>
            <div className="space-y-1.5 text-text-secondary">
              <div className="flex justify-between border-b border-grid-line/50 pb-1">
                <span>SELECT * FROM Users</span>
                <span className="text-tech-blue">14ms</span>
              </div>
              <div className="flex justify-between border-b border-grid-line/50 pb-1">
                <span>INSERT INTO Sales</span>
                <span className="text-accent">Done</span>
              </div>
              <div className="flex justify-between">
                <span>UPDATE Inventory</span>
                <span className="text-text-primary">Syncing...</span>
              </div>
            </div>
            <div className="text-[7px] text-text-secondary/50 text-right">
              AUTH_LEVEL: ACCESS_GRANTED
            </div>
          </div>
        );
      case "dashboards-empresariais":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-4 border border-grid-line font-mono text-[10px]">
            <div className="flex justify-between items-center text-[8px] text-text-secondary">
              <span>REALTIME PERFORMANCE</span>
              <span className="text-accent animate-pulse">● LIVE</span>
            </div>
            <div className="flex items-end justify-between h-20 px-2 border-b border-grid-line">
              <div className="w-4 h-6 bg-tech-blue/20"></div>
              <div className="w-4 h-10 bg-tech-blue/40"></div>
              <div className="w-4 h-8 bg-tech-blue/30"></div>
              <div className="w-4 h-14 bg-tech-blue/60"></div>
              <div className="w-4 h-16 bg-accent"></div>
            </div>
            <div className="flex justify-between text-[8px] text-text-secondary">
              <span>META MENSAL</span>
              <span className="text-accent font-bold">112% ATINGIDA</span>
            </div>
          </div>
        );
      case "automacoes":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-3 border border-grid-line font-mono text-[9px]">
            <div className="flex items-center gap-1.5 border-b border-grid-line pb-1.5 text-text-secondary text-[8px]">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              <span>WhatsApp Integration API</span>
            </div>
            <div className="space-y-2 my-auto">
              <div className="bg-surface p-1.5 text-text-secondary w-[80%] border border-grid-line rounded-none">
                <span className="text-text-primary text-[8px] block font-bold mb-0.5">Cliente:</span>
                Gostaria de agendar uma reunião para hoje às 14h.
              </div>
              <div className="bg-accent/10 p-1.5 text-text-primary w-[80%] ml-auto border border-accent/20 rounded-none">
                <span className="text-accent text-[8px] block font-bold mb-0.5">Automize Bot:</span>
                Horário reservado! Link de confirmação enviado.
              </div>
            </div>
            <div className="text-[7px] text-text-secondary/50 text-right">
              API Status: Active
            </div>
          </div>
        );
      case "comercio-digital":
        return (
          <div className="w-full h-full flex flex-col justify-between bg-bg-primary/90 p-4 border border-grid-line font-mono text-[10px]">
            <div className="flex justify-between items-center text-[8px]">
              <span className="text-text-secondary">ESTOQUE ATUAL: 14</span>
              <span className="text-accent font-bold">R$ 299,00</span>
            </div>
            <div className="my-auto space-y-1.5 text-center">
              <div className="font-bold text-text-primary">Módulo Integrador v2</div>
              <div className="text-[8px] text-text-secondary">Frete calculado: R$ 0,00 (Grátis)</div>
              <div className="h-6 bg-accent text-bg-primary font-bold text-[9px] flex items-center justify-center">
                COMPRAR AGORA
              </div>
            </div>
            <div className="text-center text-[8px] text-accent">
              Fatura de Pagamento Gerada
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "sites-estrategicos":
        return <Layout className="w-5 h-5" />;
      case "landing-pages":
        return <Zap className="w-5 h-5" />;
      case "sistemas-personalizados":
        return <Database className="w-5 h-5" />;
      case "dashboards-empresariais":
        return <BarChart3 className="w-5 h-5" />;
      case "automacoes":
        return <MessageSquareCode className="w-5 h-5" />;
      case "comercio-digital":
        return <ShoppingBag className="w-5 h-5" />;
      default:
        return <ArrowRight className="w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
      {/* Services List Left Side (8 Columns) */}
      <div className="lg:col-span-8 border-t border-grid-line divide-y divide-grid-line">
        {servicesData.map((service) => {
          const isActive = activeId === service.id;
          return (
            <div
              key={service.id}
              className={`group transition-all duration-300 py-6 px-4 md:px-6 cursor-pointer focus-within:bg-surface/10 ${
                isActive ? "bg-surface/20 border-l-2 border-accent" : "hover:bg-surface/10"
              }`}
              onClick={() => setActiveId(service.id)}
              onMouseEnter={() => setActiveId(service.id)}
            >
              {/* Row Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="font-mono text-xs md:text-sm text-text-secondary tracking-widest">
                    {service.number}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <span className={`${isActive ? "text-accent" : "text-text-secondary group-hover:text-text-primary"} transition-colors duration-200`}>
                      {getServiceIcon(service.id)}
                    </span>
                    <h3 className="font-display font-medium text-lg md:text-xl text-text-primary">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 transition-transform duration-300 ${
                    isActive ? "rotate-90 text-accent" : "text-text-secondary/50 group-hover:text-text-primary"
                  }`}
                />
              </div>

              {/* Expandable description and tags container */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pl-8 md:pl-11 space-y-4">
                      <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl">
                        {service.description}
                      </p>

                      {/* Deliverables tags */}
                      <div>
                        <span className="block text-[10px] font-mono text-text-secondary/70 uppercase tracking-widest mb-2">
                          O que desenvolvemos neste escopo:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {service.deliverables.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] md:text-xs font-medium text-text-primary bg-bg-secondary px-2.5 py-1 border border-grid-line rounded-none"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Technical specifications */}
                      <div className="flex items-center gap-2 text-[10px] font-mono text-tech-blue bg-tech-blue/5 border border-tech-blue/15 px-3 py-1.5 w-fit">
                        <span>ESTRUTURA TÉCNICA:</span>
                        <span>{service.technicalInfo}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Visual Mockup Container Right Side (4 Columns - Desktop only) */}
      <div className="lg:col-span-4 sticky top-28 hidden lg:block">
        <div className="relative aspect-square w-full bg-surface border border-grid-line p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-grid-line pb-3">
            <span className="text-[10px] font-mono text-text-secondary tracking-widest">
              VISUALIZADOR_MOCK
            </span>
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          </div>

          <div className="h-56 w-full my-auto flex items-center justify-center">
            {renderPreview(activeId)}
          </div>

          <div className="text-[9px] font-mono text-text-secondary/60 leading-tight">
            INTERFACE RENDERIZADA EM TEMPO REAL PARA DEMONSTRAÇÃO DO ESCOPO SELECIONADO.
          </div>
        </div>
      </div>
    </div>
  );
};
