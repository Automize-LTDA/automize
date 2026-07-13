import React, { useState, useRef, useEffect, useCallback } from "react";
import { AlertCircle, CheckCircle, GripVertical } from "lucide-react";

export const BeforeAfter: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMove]);

  const beforeItems = [
    "Informações espalhadas",
    "Tarefas manuais e repetitivas",
    "Atendimento lento ao cliente",
    "Planilhas desatualizadas",
    "Perda silenciosa de oportunidades",
    "Dificuldade para acompanhar resultados",
  ];

  const afterItems = [
    "Dados centralizados e unificados",
    "Processos executados no piloto automático",
    "Atendimento rápido e assertivo",
    "Operação organizada e limpa",
    "Oportunidades registradas no CRM",
    "Indicadores de performance acessíveis",
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      {/* Keyboard Accessibility Toggles */}
      <div className="flex justify-center gap-4 text-xs font-mono">
        <button
          onClick={() => setSliderPos(20)}
          className="border border-grid-line px-3 py-1 hover:border-red-500/50 transition-colors focus:outline-none"
        >
          Visualizar Antes
        </button>
        <button
          onClick={() => setSliderPos(50)}
          className="border border-grid-line px-3 py-1 hover:border-text-primary transition-colors focus:outline-none"
        >
          Comparação Dividida
        </button>
        <button
          onClick={() => setSliderPos(80)}
          className="border border-grid-line px-3 py-1 hover:border-accent/50 transition-colors focus:outline-none"
        >
          Visualizar Depois
        </button>
      </div>

      {/* Main Drag Sandbox */}
      <div
        ref={containerRef}
        className="relative w-full h-[450px] bg-bg-secondary border border-grid-line select-none overflow-hidden touch-none"
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          if (e.touches.length > 0) {
            handleMove(e.touches[0].clientX);
          }
        }}
      >
        {/* ================= BEFORE LAYER (Base Underneath) ================= */}
        <div className="absolute inset-0 w-full h-full bg-[#101318] p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-red-400 bg-red-400/10 px-2 py-0.5 border border-red-400/20">
              OPERACIONAL ATUAL
            </span>
            <span className="font-display font-medium text-lg text-red-400/80">
              Antes da Automize
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl my-auto">
            {beforeItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 bg-red-950/10 border border-red-500/10"
              >
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span className="text-sm text-text-secondary leading-snug">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-[9px] font-mono text-red-500/50">
            ERR_PROCESS_SLUGGISH // REPETITIVE_WORKFLOWS_DETECTED
          </div>
        </div>

        {/* ================= AFTER LAYER (Overlaid with clip path or width) ================= */}
        <div
          className="absolute inset-0 h-full bg-[#0d120a] p-8 flex flex-col justify-between border-r border-accent/20 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          {/* Prevent text wrapping when container size changes */}
          <div className="w-[1000px] max-w-7xl flex flex-col justify-between h-full">
            <div className="flex items-center justify-between w-[95%]">
              <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 border border-accent/20">
                PROCESSO AUTOMATIZADO
              </span>
              <span className="font-display font-medium text-lg text-accent">
                Depois da Automize
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl my-auto">
              {afterItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-accent/5 border border-accent/15"
                >
                  <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-text-primary leading-snug font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="text-[9px] font-mono text-accent/50">
              SYS_OK // AUTOMATION_UPTIME_100% // ENGINE_RUNNING
            </div>
          </div>
        </div>

        {/* DRAG HANDLE BAR */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-accent/80 cursor-ew-resize z-30"
          style={{ left: `${sliderPos}%` }}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-none bg-accent border border-bg-primary text-bg-primary shadow-[0_0_12px_rgba(182,255,59,0.6)] flex items-center justify-center cursor-pointer"
            aria-label="Arrastar controle deslizante"
          >
            <GripVertical className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-text-secondary/70 font-mono">
        Arraste a barra para revelar as diferenças de performance operacional
      </div>
    </div>
  );
};
