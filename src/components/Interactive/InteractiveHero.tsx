import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, UserCheck, CreditCard, Bell, CheckCircle2, ChevronRight } from "lucide-react";

interface NodeData {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  description: string;
  technical: string;
  x: number; // grid column (1-3)
  y: number; // vertical order in middle column (1-4)
}

export const InteractiveHero: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Flow nodes coordinates configuration
  const nodes: NodeData[] = [
    {
      id: "entrada",
      label: "Novo Cliente",
      icon: UserPlus,
      description: "Um visitante preenche o formulário ou envia mensagem inicial por WhatsApp.",
      technical: "Webhook trigger ➔ payload capture",
      x: 1,
      y: 2,
    },
    {
      id: "cadastro",
      label: "Cadastro Automático",
      icon: UserPlus,
      description: "O sistema cria a ficha do cliente no banco de dados e sincroniza com o CRM em milissegundos.",
      technical: "REST API Request ➔ database sync",
      x: 2,
      y: 1,
    },
    {
      id: "qualificacao",
      label: "Qualificação de Lead",
      icon: UserCheck,
      description: "Uma API de enricher valida a empresa, número de WhatsApp e enriquece os dados operacionais.",
      technical: "Data enrichment service ➔ scoring rules",
      x: 2,
      y: 2,
    },
    {
      id: "pagamento",
      label: "Processamento de Pix",
      icon: CreditCard,
      description: "Gateway de pagamento gera o Pix dinâmico e aguarda a confirmação de recebimento imediato.",
      technical: "Webhook callback ➔ payment confirmation",
      x: 2,
      y: 3,
    },
    {
      id: "notificacao",
      label: "Notificação Disparada",
      icon: Bell,
      description: "WhatsApp envia a confirmação para o cliente e o canal comercial no Slack recebe o alerta de venda.",
      technical: "WhatsApp Cloud API ➔ Slack notification",
      x: 2,
      y: 4,
    },
    {
      id: "saida",
      label: "Venda Concluída",
      icon: CheckCircle2,
      description: "Acesso liberado, equipe notificada e nota fiscal emitida de forma autônoma.",
      technical: "ERP invoice creation ➔ operational success",
      x: 3,
      y: 2.5,
    },
  ];

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[1.2] bg-surface/40 border border-grid-line p-6 md:p-8 rounded-none overflow-hidden select-none">
      {/* Absolute technical background design */}
      <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-text-secondary/50 tracking-wider">
        SYS_STATUS: ACTIVE // LATENCY: 24ms
      </div>

      {/* SVG Connecting Lines with flowing data packets */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4DA3FF" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#B6FF3B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B6FF3B" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Desktop Paths (calculated dynamically relative to box percentages) */}
        {/* Entrada (x: 1, y: 2) -> Middle Column (x: 2, y: 1 to 4) */}
        <path d="M 22% 50% L 35% 25%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 22% 50% L 35% 42%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 22% 50% L 35% 58%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 22% 50% L 35% 75%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

        {/* Middle Column -> Saída (x: 3, y: 2.5) */}
        <path d="M 62% 25% L 75% 62%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 62% 42% L 75% 62%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 62% 58% L 75% 62%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        <path d="M 62% 75% L 75% 62%" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

        {/* Highlighted active flow lines with moving data dots */}
        <path d="M 22% 50% Q 30% 30% 35% 25%" fill="none" stroke="url(#gradient-line)" strokeWidth="1.5" className="opacity-40" />
        <path d="M 22% 50% Q 30% 50% 35% 42%" fill="none" stroke="url(#gradient-line)" strokeWidth="1.5" className="opacity-40" />
        <path d="M 22% 50% Q 30% 55% 35% 58%" fill="none" stroke="url(#gradient-line)" strokeWidth="1.5" className="opacity-40" />
        <path d="M 22% 50% Q 30% 70% 35% 75%" fill="none" stroke="url(#gradient-line)" strokeWidth="1.5" className="opacity-40" />

        {/* Moving data packets (green dots flowing from left to right) */}
        <circle r="4" fill="#B6FF3B" className="shadow-[0_0_8px_#B6FF3B]">
          <animateMotion dur="4s" repeatCount="indefinite" path="M 22% 50% Q 30% 30% 35% 25%" />
        </circle>
        <circle r="4" fill="#4DA3FF" className="shadow-[0_0_8px_#4DA3FF]">
          <animateMotion dur="3s" begin="1s" repeatCount="indefinite" path="M 22% 50% Q 30% 50% 35% 42%" />
        </circle>
        <circle r="4" fill="#B6FF3B" className="shadow-[0_0_8px_#B6FF3B]">
          <animateMotion dur="5s" begin="2s" repeatCount="indefinite" path="M 22% 50% Q 30% 55% 35% 58%" />
        </circle>
        <circle r="4" fill="#4DA3FF" className="shadow-[0_0_8px_#4DA3FF]">
          <animateMotion dur="3.5s" begin="0.5s" repeatCount="indefinite" path="M 22% 50% Q 30% 70% 35% 75%" />
        </circle>

        {/* Outputs flow lines to output node */}
        <circle r="4" fill="#B6FF3B" className="shadow-[0_0_8px_#B6FF3B]">
          <animateMotion dur="4.2s" begin="0.8s" repeatCount="indefinite" path="M 62% 25% L 75% 62%" />
        </circle>
        <circle r="4" fill="#B6FF3B" className="shadow-[0_0_8px_#B6FF3B]">
          <animateMotion dur="3.2s" begin="1.8s" repeatCount="indefinite" path="M 62% 42% L 75% 62%" />
        </circle>
        <circle r="4" fill="#4DA3FF" className="shadow-[0_0_8px_#4DA3FF]">
          <animateMotion dur="4.8s" begin="2.2s" repeatCount="indefinite" path="M 62% 58% L 75% 62%" />
        </circle>
        <circle r="4" fill="#B6FF3B" className="shadow-[0_0_8px_#B6FF3B]">
          <animateMotion dur="3.8s" begin="1.2s" repeatCount="indefinite" path="M 62% 75% L 75% 62%" />
        </circle>
      </svg>

      {/* Nodes Layer Layout */}
      <div className="absolute inset-0 grid grid-cols-3 items-center justify-center p-4">
        {/* Left Column (Input) */}
        <div className="flex justify-center">
          {nodes
            .filter((n) => n.x === 1)
            .map((node) => (
              <NodeButton
                key={node.id}
                node={node}
                isHovered={hoveredNode === node.id}
                onHoverChange={(isHovering) => setHoveredNode(isHovering ? node.id : null)}
              />
            ))}
        </div>

        {/* Middle Column (Processings) */}
        <div className="flex flex-col justify-between h-full py-4 gap-3">
          {nodes
            .filter((n) => n.x === 2)
            .map((node) => (
              <div key={node.id} className="flex justify-center">
                <NodeButton
                  node={node}
                  isHovered={hoveredNode === node.id}
                  onHoverChange={(isHovering) => setHoveredNode(isHovering ? node.id : null)}
                />
              </div>
            ))}
        </div>

        {/* Right Column (Output) */}
        <div className="flex justify-center">
          {nodes
            .filter((n) => n.x === 3)
            .map((node) => (
              <NodeButton
                key={node.id}
                node={node}
                isHovered={hoveredNode === node.id}
                onHoverChange={(isHovering) => setHoveredNode(isHovering ? node.id : null)}
              />
            ))}
        </div>
      </div>

      {/* Tooltip Overlay */}
      <AnimatePresence>
        {hoveredNode && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 bg-bg-secondary border border-grid-line p-4 shadow-xl z-20 flex flex-col gap-1.5"
          >
            {(() => {
              const activeNode = nodes.find((n) => n.id === hoveredNode);
              if (!activeNode) return null;
              const Icon = activeNode.icon;
              return (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-mono font-bold text-accent uppercase tracking-wider">
                      <Icon className="w-3.5 h-3.5" />
                      {activeNode.label}
                    </span>
                    <span className="text-[10px] font-mono text-tech-blue uppercase bg-tech-blue/10 px-2 py-0.5">
                      {activeNode.technical}
                    </span>
                  </div>
                  <p className="text-sm text-text-primary leading-relaxed">
                    {activeNode.description}
                  </p>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructional helper text */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-[10px] text-text-secondary/60 font-mono flex items-center gap-1.5 pointer-events-none">
        <span>Passe o mouse nos nós para detalhar</span>
        <ChevronRight className="w-3 h-3 animate-pulse" />
      </div>
    </div>
  );
};

interface NodeButtonProps {
  node: NodeData;
  isHovered: boolean;
  onHoverChange: (isHovering: boolean) => void;
}

const NodeButton: React.FC<NodeButtonProps> = ({ node, isHovered, onHoverChange }) => {
  const Icon = node.icon;
  
  // Custom highlights per node placement
  const borderClass = isHovered 
    ? node.id === "saida" 
      ? "border-accent shadow-[0_0_12px_rgba(182,255,59,0.25)]" 
      : "border-tech-blue shadow-[0_0_12px_rgba(77,163,255,0.25)]"
    : "border-grid-line";

  const bgClass = isHovered 
    ? node.id === "saida"
      ? "bg-accent/10"
      : "bg-tech-blue/10"
    : "bg-surface";

  const iconColor = isHovered
    ? node.id === "saida"
      ? "text-accent"
      : "text-tech-blue"
    : "text-text-secondary";

  return (
    <div
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className={`relative flex flex-col items-center justify-center p-3 md:p-4 border transition-all duration-300 w-24 h-20 md:w-32 md:h-24 cursor-pointer text-center select-none ${borderClass} ${bgClass}`}
    >
      <Icon className={`w-5 h-5 md:w-6 md:h-6 mb-1.5 transition-colors duration-300 ${iconColor}`} />
      <span className="text-[10px] md:text-xs font-medium text-text-primary line-clamp-2 leading-tight">
        {node.label}
      </span>
      
      {/* Little green check dot for final stage */}
      {node.id === "saida" && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border border-bg-primary shadow-[0_0_6px_#B6FF3B]"></span>
      )}
    </div>
  );
};
