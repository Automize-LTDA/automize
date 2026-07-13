import React, { useState } from "react";
import { simulatorData } from "../../data/simulator";
import { motion, AnimatePresence } from "framer-motion";
import * as LucideIcons from "lucide-react";

export const FlowSimulator: React.FC = () => {
  const [activeFlowId, setActiveFlowId] = useState<string>("atendimento");
  const activeFlow = simulatorData.find((f) => f.id === activeFlowId) || simulatorData[0];

  // Dynamic Lucide Icon picker
  const renderIcon = (name: string, className: string = "w-5 h-5") => {
    const IconComponent = (LucideIcons as any)[name];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.HelpCircle className={className} />;
  };

  const getStepTag = (type: string) => {
    switch (type) {
      case "trigger":
        return { label: "1. Gatilho (Entrada)", color: "text-tech-blue border-tech-blue/20 bg-tech-blue/5" };
      case "process":
        return { label: "2. Processamento (Core)", color: "text-text-primary border-grid-line bg-surface" };
      case "notify":
        return { label: "3. Conexão (Notificação)", color: "text-text-secondary border-grid-line bg-surface" };
      case "result":
        return { label: "4. Resultado (Eficiência)", color: "text-accent border-accent/20 bg-accent/5" };
      default:
        return { label: "Etapa", color: "text-text-secondary border-grid-line" };
    }
  };

  return (
    <div className="max-w-5xl mx-auto border border-grid-line bg-bg-secondary p-6 md:p-10 rounded-none relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-3 font-mono text-[9px] text-text-secondary/30 pointer-events-none">
        FLOW_ENGINE // VER_4.0
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Selector Tabs (Left 4 Columns) */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <span className="text-[10px] font-mono text-text-secondary/70 uppercase tracking-widest mb-2 block">
            Escolha uma operação:
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {simulatorData.map((flow) => {
              const isActive = flow.id === activeFlowId;
              return (
                <button
                  key={flow.id}
                  onClick={() => setActiveFlowId(flow.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-left border transition-all duration-300 text-xs md:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-accent ${
                    isActive
                      ? "bg-surface border-accent text-accent shadow-[0_0_8px_rgba(182,255,59,0.15)]"
                      : "bg-surface/30 border-grid-line text-text-secondary hover:text-text-primary hover:border-text-secondary/30"
                  }`}
                >
                  {renderIcon(flow.iconName, `w-4.5 h-4.5 shrink-0 ${isActive ? "text-accent" : "text-text-secondary"}`)}
                  <span className="truncate">{flow.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Flow Output (Right 8 Columns) */}
        <div className="lg:col-span-8 flex flex-col justify-between border border-grid-line p-6 bg-bg-primary/50 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlow.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Header inside display */}
              <div className="flex items-center justify-between border-b border-grid-line pb-3">
                <span className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider flex items-center gap-2">
                  {renderIcon(activeFlow.iconName, "w-4 h-4 text-accent")}
                  Simulação: {activeFlow.name}
                </span>
                <span className="text-[9px] font-mono text-accent bg-accent/10 px-2 py-0.5 border border-accent/20">
                  AUTÔNOMO
                </span>
              </div>

              {/* Vertical steps path */}
              <div className="relative pl-6 md:pl-8 space-y-6">
                {/* Timeline vertical guide line */}
                <div className="absolute left-[9px] top-2 bottom-2 w-[1px] bg-grid-line"></div>

                {activeFlow.steps.map((step, idx) => {
                  const tagInfo = getStepTag(step.type);
                  return (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.25 }}
                      key={idx}
                      className="relative"
                    >
                      {/* Bullet on timeline */}
                      <div
                        className={`absolute left-[-22px] top-1.5 w-3 h-3 rounded-none border border-bg-primary transition-all duration-300 ${
                          step.type === "result"
                            ? "bg-accent shadow-[0_0_8px_#B6FF3B]"
                            : step.type === "trigger"
                            ? "bg-tech-blue shadow-[0_0_8px_#4DA3FF]"
                            : "bg-text-secondary"
                        }`}
                      ></div>

                      {/* Step card */}
                      <div className="flex flex-col gap-1.5">
                        <span className={`text-[9px] font-mono border px-2 py-0.5 w-fit uppercase tracking-widest ${tagInfo.color}`}>
                          {tagInfo.label}
                        </span>
                        <h4 className="text-sm font-semibold text-text-primary leading-tight">
                          {step.label}
                        </h4>
                        <p className="text-xs text-text-secondary">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CTA Box */}
          <div className="mt-8 pt-6 border-t border-grid-line flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="block text-xs font-mono text-text-secondary">Conclusão do diagnóstico</span>
              <h4 className="text-sm md:text-base font-medium text-text-primary">
                Esse processo ainda é feito manualmente na sua empresa?
              </h4>
            </div>
            <a
              href="#precos"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 shrink-0"
            >
              Quero automatizar
              <LucideIcons.ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
