import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Check,
  Smartphone,
  Laptop,
  Server,
  Database,
  Shield,
  Zap,
  MessageSquare,
  Clock,
  DollarSign,
  FileText,
  Info,
  Sparkles,
  ChevronRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react";

const icons = {
  robot: String.fromCodePoint(0x1f916),
  project: String.fromCodePoint(0x1f4cb),
  sections: String.fromCodePoint(0x1f4d1),
  integration: String.fromCodePoint(0x1f517),
  fastTrack: String.fromCodePoint(0x26a1, 0xfe0f),
  support: String.fromCodePoint(0x1f6e0, 0xfe0f),
  money: String.fromCodePoint(0x1f4b0),
  deadline: String.fromCodePoint(0x23f3),
  calendar: String.fromCodePoint(0x1f4c5),
  user: String.fromCodePoint(0x1f464),
  building: String.fromCodePoint(0x1f3e2),
  email: String.fromCodePoint(0x1f4e7),
  phone: String.fromCodePoint(0x1f4f1),
  chat: String.fromCodePoint(0x1f4ac),
};

const formatWhatsApp = (value: string) => {
  const clean = value.replace(/\D/g, "");
  const truncated = clean.slice(0, 11);
  if (truncated.length > 10) {
    return `(${truncated.slice(0, 2)}) ${truncated.slice(2, 7)}-${truncated.slice(7)}`;
  } else if (truncated.length > 6) {
    return `(${truncated.slice(0, 2)}) ${truncated.slice(2, 6)}-${truncated.slice(6)}`;
  } else if (truncated.length > 2) {
    return `(${truncated.slice(0, 2)}) ${truncated.slice(2)}`;
  } else if (truncated.length > 0) {
    return `(${truncated}`;
  }
  return truncated;
};

interface ProjectType {
  id: string;
  title: string;
  description: string;
  priceBase: number;
  daysBase: number;
  basePages: number;
  maxPages: number;
  icon: React.ComponentType<any>;
  labelPages: string;
}

interface IntegrationOption {
  id: string;
  name: string;
  price: number;
  desc: string;
  icon: React.ComponentType<any>;
}

interface SupportPlan {
  id: string;
  name: string;
  price: number;
  desc: string;
  features: string[];
}

const PROJECT_TYPES: ProjectType[] = [
  {
    id: "landing-page",
    title: "Landing Page",
    description: "Página de conversão única com foco em vendas, captação de leads e alta performance.",
    priceBase: 1800,
    daysBase: 7,
    basePages: 1,
    maxPages: 5,
    icon: Zap,
    labelPages: "Seções de Conteúdo"
  },
  {
    id: "site-institucional",
    title: "Site Institucional",
    description: "Website institucional premium completo para posicionamento de marca, serviços e blog.",
    priceBase: 3500,
    daysBase: 15,
    basePages: 5,
    maxPages: 20,
    icon: Laptop,
    labelPages: "Páginas Internas"
  },
  {
    id: "loja-virtual",
    title: "Loja Virtual (E-commerce)",
    description: "Plataforma de comércio eletrônico com catálogo de produtos, carrinho e checkout integrados.",
    priceBase: 5500,
    daysBase: 25,
    basePages: 10,
    maxPages: 50,
    icon: Smartphone,
    labelPages: "Páginas/Categorias principais"
  },
  {
    id: "sistema-personalizado",
    title: "Sistema / Dashboard",
    description: "Plataforma web sob medida para gerenciamento de dados, painéis administrativos e processos de equipe.",
    priceBase: 8000,
    daysBase: 35,
    basePages: 8,
    maxPages: 40,
    icon: Server,
    labelPages: "Telas/Módulos do Sistema"
  },
  {
    id: "automacao",
    title: "Automação Operacional",
    description: "Fluxos de trabalho integrados por APIs, bots de WhatsApp, sincronização de dados e eliminação de tarefas manuais.",
    priceBase: 2500,
    daysBase: 10,
    basePages: 1,
    maxPages: 10,
    icon: Database,
    labelPages: "Fluxos / Processos a automatizar"
  }
];

const INTEGRATIONS: IntegrationOption[] = [
  {
    id: "whatsapp",
    name: "API Oficial do WhatsApp Business",
    price: 1200,
    desc: "Disparo automático de mensagens, alertas e atendimento automatizado (chatbot).",
    icon: MessageSquare
  },
  {
    id: "crm_erp",
    name: "Sincronização CRM / ERP",
    price: 1000,
    desc: "Integração automática com Salesforce, RD Station, Hubspot, Tiny, Bling ou similar.",
    icon: Server
  },
  {
    id: "payments",
    name: "Checkout & Gateway de Pagamento",
    price: 800,
    desc: "Receba pagamentos de forma automatizada por Pix, Cartão de Crédito e Boleto (Stripe, Asaas, etc).",
    icon: DollarSign
  },
  {
    id: "auth",
    name: "Autenticação e Níveis de Acesso",
    price: 900,
    desc: "Login de usuários seguro com diferentes permissões (Admin, Operador, Cliente).",
    icon: Shield
  },
  {
    id: "database",
    name: "Banco de Dados & Armazenamento de Arquivos",
    price: 1200,
    desc: "Estrutura dedicada na nuvem para guardar relatórios, cadastros e histórico operacional.",
    icon: Database
  },
  {
    id: "dashboards",
    name: "Relatórios & Gráficos Interativos",
    price: 1500,
    desc: "Painel de análise de dados visuais com filtros avançados para tomada de decisão.",
    icon: FileText
  }
];

const SUPPORT_PLANS: SupportPlan[] = [
  {
    id: "basico",
    name: "Suporte Reativo",
    price: 0,
    desc: "Para quem cuida da própria hospedagem e quer suporte apenas para correções pontuais críticas.",
    features: [
      "Garantia de 90 dias contra bugs",
      "Suporte por e-mail (resposta em até 48h)",
      "Infraestrutura por conta do cliente"
    ]
  },
  {
    id: "profissional",
    name: "Suporte Profissional",
    price: 450,
    desc: "O ideal para pequenas e médias empresas. Garantia de estabilidade e pequenas melhorias inclusas.",
    features: [
      "Hospedagem inclusa (servidores rápidos)",
      "Backups automáticos semanais",
      "Suporte via WhatsApp (resposta em até 8h úteis)",
      "2 horas mensais para ajustes/melhorias"
    ]
  },
  {
    id: "premium",
    name: "Operação Dedicada VIP",
    price: 1200,
    desc: "Monitoramento em tempo real e evolução constante para sistemas e automações críticas de alta escala.",
    features: [
      "Hospedagem elástica de alta performance",
      "Backups diários com histórico de 30 dias",
      "Monitoramento ativo de quedas e erros 24/7",
      "Canal prioritário no WhatsApp (resposta em até 2h)",
      "6 horas mensais para evolução de recursos"
    ]
  }
];

interface PricingPageProps {
  onBackToHome: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onBackToHome }) => {
  const [selectedType, setSelectedType] = useState<string>("landing-page");
  const [pagesCount, setPagesCount] = useState<number>(1);
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [selectedSupport, setSelectedSupport] = useState<string>("basico");

  // Navigation within pricing page (Configurator vs Contact form)
  const [isSubmittingContact, setIsSubmittingContact] = useState<boolean>(false);

  // Contact Form Fields
  const [formState, setFormState] = useState({
    nome: "",
    empresa: "",
    whatsapp: "",
    email: "",
    mensagemExtra: ""
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Get active project type details
  const activeType = PROJECT_TYPES.find(t => t.id === selectedType) || PROJECT_TYPES[0];

  // Keep pagesCount within valid bounds when project type changes
  useEffect(() => {
    if (pagesCount < activeType.basePages) {
      setPagesCount(activeType.basePages);
    } else if (pagesCount > activeType.maxPages) {
      setPagesCount(activeType.maxPages);
    }
  }, [selectedType, pagesCount, activeType.basePages, activeType.maxPages]);

  // Calculate Price & Timeline
  const calculateEstimate = () => {
    let setupPrice = activeType.priceBase;
    let timelineDays = activeType.daysBase;

    // Additional pages cost
    if (pagesCount > activeType.basePages) {
      const extraPages = pagesCount - activeType.basePages;
      setupPrice += extraPages * 400;
      timelineDays += Math.ceil(extraPages * 1.5);
    }

    // Add selected integrations price
    selectedIntegrations.forEach(id => {
      const integration = INTEGRATIONS.find(i => i.id === id);
      if (integration) {
        setupPrice += integration.price;
        timelineDays += 3; // add 3 days per integration
      }
    });

    // Urgency adjustment (Fast-track option)
    if (isUrgent) {
      setupPrice += Math.round(setupPrice * 0.25); // +25%
      timelineDays = Math.max(3, Math.round(timelineDays * 0.7)); // reduce timeline by 30% (minimum 3 days)
    }

    // Monthly support cost
    const supportPlan = SUPPORT_PLANS.find(s => s.id === selectedSupport) || SUPPORT_PLANS[0];
    const monthlyPrice = supportPlan.price;

    return {
      setupPrice,
      timelineDays,
      monthlyPrice,
      supportName: supportPlan.name
    };
  };

  const { setupPrice, timelineDays, monthlyPrice, supportName } = calculateEstimate();

  const handleToggleIntegration = (id: string) => {
    setSelectedIntegrations(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleWhatsAppShare = () => {
    console.log("[PricingPage] handleWhatsAppShare started");

    const integrationsText = selectedIntegrations.length > 0
      ? selectedIntegrations.map(id => INTEGRATIONS.find(i => i.id === id)?.name).join(", ")
      : "Nenhuma";
    console.log("[PricingPage] integrationsText:", integrationsText, "Has corrupted?", integrationsText.includes("\uFFFD"));

    const lines: string[] = [];

    if (formState.nome) {
      lines.push(
        `${icons.user} *DADOS DO LEAD:*`,
        `• *Nome:* ${formState.nome}`,
        `• *Empresa:* ${formState.empresa || "Não informada"}`,
        `• *E-mail:* ${formState.email}`,
        `• *WhatsApp:* ${formState.whatsapp}`,
        ""
      );
      console.log("[PricingPage] lead details lines added. Has corrupted?", lines.join("\n").includes("\uFFFD"));
    }

    lines.push(
      `${icons.robot} *AUTOMIZE CHATBOT — RESUMO DE ORÇAMENTO* ${icons.robot}`,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      `${icons.project} *Tipo de Projeto:* ${activeType.title}`,
      `${icons.sections} *Quantidade de ${activeType.labelPages}:* ${pagesCount}`,
      `${icons.integration} *Integrações:* ${integrationsText}`,
      `${icons.fastTrack} *Fast Track (Urgente):* ${isUrgent ? `Sim ${icons.fastTrack} (Taxa +25% | Entrega 30% mais rápida)` : "Não — Prazo padrão"}`,
      `${icons.support} *Suporte Mensal:* ${supportName} (R$ ${monthlyPrice}/mês)`,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      `${icons.money} *Setup Estimado:* R$ ${setupPrice.toLocaleString("pt-BR")}`,
      `${icons.deadline} *Prazo Estimado:* ~${timelineDays} dias úteis`,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      `${icons.calendar} *Simulado em:* ${new Date().toLocaleDateString("pt-BR")}`
    );
    console.log("[PricingPage] full lines array populated. Has corrupted?", lines.join("\n").includes("\uFFFD"));

    const mensagem = lines.join("\n");
    console.log("[PricingPage] final merged message:", mensagem, "Has corrupted?", mensagem.includes("\uFFFD"));

    // Detecta se a mensagem já está corrompida.
    if (mensagem.includes("\uFFFD")) {
      console.error("A mensagem contém caracteres corrompidos:", mensagem);
      return;
    }

    const url = new URL("https://wa.me/5581999374666");
    url.searchParams.set("text", mensagem);
    console.log("[PricingPage] final URL searchParams text:", url.searchParams.get("text"), "Has corrupted?", url.searchParams.get("text")?.includes("\uFFFD"));

    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (e.target.name === "whatsapp") {
      value = formatWhatsApp(value);
    }
    setFormState({
      ...formState,
      [e.target.name]: value
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.nome || !formState.email || !formState.whatsapp) {
      setSubmitStatus("error");
      return;
    }

    setSubmitStatus("loading");

    // Simulate API Submission
    setTimeout(() => {
      setSubmitStatus("success");
    }, 1800);
  };

  return (
    <div className="pt-24 pb-28 lg:pb-20 max-w-7xl mx-auto px-4 md:px-8 text-left">
      {/* Back to Home Button */}
      <button
        onClick={onBackToHome}
        className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent transition-colors mb-8 cursor-pointer focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4" />
        VOLTAR PARA HOME
      </button>

      {/* Header Grid */}
      <div className="mb-12 md:mb-16 border-b border-grid-line pb-8">
        <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
          // CALCULADORA DE PROJETOS E TECNOLOGIA
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4 max-w-3xl">
          Simule o orçamento e prazo da sua solução digital.
        </h1>
        <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl">
          Selecione o tipo de projeto, personalize as especificações e adicione integrações. Veja o custo estimado e cronograma serem recalculados em tempo real.
        </p>
      </div>

      {/* Main Form + Preview Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column: Configurator Steps OR Contact Form (8 Columns) */}
        <div className="lg:col-span-8 space-y-12">

          {!isSubmittingContact ? (
            <>
              {/* Step 1: Project Type */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center font-mono text-[10px] font-bold">1</span>
                  <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">Selecione o Tipo de Projeto</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {PROJECT_TYPES.map((type) => {
                    const Icon = type.icon;
                    const isSelected = selectedType === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`text-left p-5 border flex flex-col justify-between min-h-[160px] transition-all duration-300 rounded-none cursor-pointer focus:outline-none ${isSelected
                          ? "bg-surface border-accent shadow-[0_0_15px_rgba(182,255,59,0.1)]"
                          : "bg-surface/20 border-grid-line hover:border-text-secondary/30 hover:bg-surface/10"
                          }`}
                      >
                        <div className="flex items-center justify-between w-full mb-3">
                          <span className={`w-8 h-8 flex items-center justify-center border ${isSelected ? "border-accent text-accent" : "border-grid-line text-text-secondary"}`}>
                            <Icon className="w-4 h-4" />
                          </span>
                          {isSelected && (
                            <span className="text-[9px] font-mono font-bold text-accent bg-accent/10 px-1.5 py-0.5 border border-accent/20">ATIVO</span>
                          )}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-sm md:text-base text-text-primary mb-1">{type.title}</h3>
                          <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{type.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Step 2: Scale Counter */}
              <section className="space-y-4 border-t border-grid-line pt-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center font-mono text-[10px] font-bold">2</span>
                    <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">Defina a Escala do Projeto</h2>
                  </div>
                  <span className="text-[10px] font-mono text-tech-blue font-bold tracking-widest">PASSO OPCIONAL</span>
                </div>

                <div className="bg-surface/30 border border-grid-line p-6 md:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display font-bold text-sm md:text-base text-text-primary">{activeType.labelPages}</h4>
                      <p className="text-xs text-text-secondary mt-0.5">Define a complexidade e quantidade de telas ou fluxos inclusos no escopo inicial.</p>
                    </div>
                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <button
                        disabled={pagesCount <= activeType.basePages}
                        onClick={() => setPagesCount(prev => Math.max(activeType.basePages, prev - 1))}
                        className="w-10 h-10 border border-grid-line bg-surface flex items-center justify-center text-text-primary hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:text-text-primary disabled:hover:border-grid-line transition-colors cursor-pointer focus:outline-none font-bold"
                      >
                        -
                      </button>
                      <span className="w-12 text-center text-base font-mono font-bold text-text-primary">
                        {pagesCount}
                      </span>
                      <button
                        disabled={pagesCount >= activeType.maxPages}
                        onClick={() => setPagesCount(prev => Math.min(activeType.maxPages, prev + 1))}
                        className="w-10 h-10 border border-grid-line bg-surface flex items-center justify-center text-text-primary hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:text-text-primary disabled:hover:border-grid-line transition-colors cursor-pointer focus:outline-none font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Visual Indicator of Pages vs Price */}
                  <div className="pt-2">
                    <input
                      type="range"
                      min={activeType.basePages}
                      max={activeType.maxPages}
                      value={pagesCount}
                      onChange={(e) => setPagesCount(parseInt(e.target.value))}
                      className="w-full h-1 bg-surface accent-accent rounded-none cursor-pointer outline-none"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-text-secondary mt-2">
                      <span>MÍNIMO: {activeType.basePages}</span>
                      <span className="text-accent">SELECIONADO: {pagesCount}</span>
                      <span>MÁXIMO: {activeType.maxPages}</span>
                    </div>
                  </div>

                  {pagesCount > activeType.basePages && (
                    <div className="bg-accent/5 border border-accent/10 p-3 text-xs flex gap-2 items-start text-text-secondary leading-relaxed">
                      <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>
                        Adicionais: <strong>+{pagesCount - activeType.basePages}</strong> {pagesCount - activeType.basePages === 1 ? "elemento extra" : "elementos extras"} inclusos. Custo: <strong>+R$ {((pagesCount - activeType.basePages) * 400).toLocaleString("pt-BR")}</strong> e prazo estendido.
                      </span>
                    </div>
                  )}
                </div>
              </section>

              {/* Step 3: Integrations Checkboxes */}
              <section className="space-y-4 border-t border-grid-line pt-8">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center font-mono text-[10px] font-bold">3</span>
                  <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">Escolha Recursos e Integrações</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {INTEGRATIONS.map((integration) => {
                    const Icon = integration.icon;
                    const isChecked = selectedIntegrations.includes(integration.id);
                    return (
                      <button
                        key={integration.id}
                        onClick={() => handleToggleIntegration(integration.id)}
                        className={`text-left p-5 border flex items-start gap-4 transition-all duration-300 rounded-none cursor-pointer focus:outline-none ${isChecked
                          ? "bg-surface border-accent shadow-[0_0_15px_rgba(182,255,59,0.05)]"
                          : "bg-surface/10 border-grid-line hover:border-text-secondary/20 hover:bg-surface/20"
                          }`}
                      >
                        <div className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 transition-all ${isChecked ? "border-accent bg-accent text-bg-primary" : "border-grid-line bg-transparent text-text-secondary"}`}>
                          {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Icon className="w-3.5 h-3.5" />}
                        </div>
                        <div className="space-y-1 text-left">
                          <div className="flex items-baseline justify-between gap-2 flex-wrap">
                            <h4 className="font-display font-bold text-sm text-text-primary">{integration.name}</h4>
                            <span className="text-xs font-mono text-accent font-bold">
                              + R$ {integration.price}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary leading-relaxed">{integration.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Step 4: Urgency and Support Tiers */}
              <section className="space-y-8 border-t border-grid-line pt-8">
                {/* Delivery priority toggle */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center font-mono text-[10px] font-bold">4</span>
                    <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">Cronograma & Suporte Operacional</h2>
                  </div>

                  <div
                    onClick={() => setIsUrgent(!isUrgent)}
                    className={`p-6 border cursor-pointer flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all duration-300 rounded-none ${isUrgent
                      ? "bg-surface border-accent shadow-[0_0_15px_rgba(182,255,59,0.05)]"
                      : "bg-surface/10 border-grid-line hover:border-text-secondary/20 hover:bg-surface/20"
                      }`}
                  >
                    <div className="space-y-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-accent font-bold bg-accent/10 px-2 py-0.5 border border-accent/30">FAST TRACK</span>
                        <h3 className="font-display font-bold text-sm md:text-base text-text-primary">Preciso de entrega urgente (Prioritário)</h3>
                      </div>
                      <p className="text-xs text-text-secondary max-w-xl leading-relaxed">
                        Prioridade total na fila de desenvolvimento. Reduz o prazo de entrega estimado em 30% aplicando uma taxa de aceleração de 25% sobre o valor total do setup.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                      <span className="text-xs font-mono text-accent font-bold">{isUrgent ? "ATIVADO" : "DESATIVADO"}</span>
                      <div className={`w-12 h-6 border p-0.5 transition-all duration-300 ${isUrgent ? "border-accent bg-accent/10" : "border-grid-line bg-transparent"}`}>
                        <div className={`w-4.5 h-4.5 bg-text-primary transition-transform duration-300 ${isUrgent ? "translate-x-6 bg-accent" : "translate-x-0"}`}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Support SLA options */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-sm md:text-base text-text-primary flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-tech-blue" />
                    Selecione o Plano Mensal de Suporte & Manutenção
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {SUPPORT_PLANS.map((plan) => {
                      const isSelected = selectedSupport === plan.id;
                      return (
                        <button
                          key={plan.id}
                          onClick={() => setSelectedSupport(plan.id)}
                          className={`text-left p-5 border flex flex-col justify-between min-h-[220px] transition-all duration-300 rounded-none cursor-pointer focus:outline-none ${isSelected
                            ? "bg-surface border-accent shadow-[0_0_15px_rgba(182,255,59,0.05)]"
                            : "bg-surface/10 border-grid-line hover:border-text-secondary/20 hover:bg-surface/20"
                            }`}
                        >
                          <div className="space-y-2 text-left">
                            <div className="flex items-baseline justify-between gap-1 flex-wrap">
                              <h4 className="font-display font-bold text-sm md:text-base text-text-primary">{plan.name}</h4>
                              <span className="text-xs font-mono text-accent font-bold">
                                {plan.price === 0 ? "Grátis" : `R$ ${plan.price}/mês`}
                              </span>
                            </div>
                            <p className="text-[11px] text-text-secondary leading-relaxed line-clamp-3">{plan.desc}</p>
                          </div>

                          <div className="border-t border-grid-line pt-3 mt-4 space-y-1.5 w-full">
                            {plan.features.map((feature, fIdx) => (
                              <div key={fIdx} className="flex items-start gap-1.5 text-[10px] text-text-primary">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0"></span>
                                <span className="leading-tight">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          ) : (
            // Contact Information form step
            <section className="bg-surface/40 border border-grid-line p-6 md:p-8 space-y-6 relative">
              <div className="absolute top-0 right-0 p-2.5 font-mono text-[9px] text-text-secondary/40 pointer-events-none">
                SECURE_GATEWAY // SLA_ENABLED
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setIsSubmittingContact(false);
                    setSubmitStatus("idle");
                  }}
                  className="inline-flex items-center gap-1 text-[10px] font-mono text-text-secondary hover:text-accent transition-colors focus:outline-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> VOLTAR AO SIMULADOR
                </button>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold text-text-primary">
                  Finalizar Solicitação de Orçamento
                </h2>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed max-w-xl">
                  Insira seus dados abaixo para enviar o escopo simulado diretamente para nossa equipe de engenharia. Analisaremos sua proposta em tempo recorde.
                </p>
              </div>

              {submitStatus === "success" ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-accent shadow-[0_0_12px_rgba(182,255,59,0.3)] animate-pulse" />
                  <h3 className="font-display font-bold text-xl text-text-primary">
                    Orçamento Enviado com Sucesso!
                  </h3>
                  <p className="text-xs md:text-sm text-text-secondary max-w-md leading-relaxed">
                    Excelente, <strong>{formState.nome}</strong>! Nossa equipe recebeu o escopo do seu projeto (<strong>{activeType.title}</strong>). Um arquiteto operacional entrará em contato via WhatsApp/E-mail em no máximo 15 minutos.
                  </p>
                  <div className="pt-6 flex flex-col sm:flex-row gap-3 w-full justify-center">
                    <button
                      onClick={handleWhatsAppShare}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white transition-all duration-300"
                    >
                      Acelerar por WhatsApp
                      <ChevronRight className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmittingContact(false);
                        setSubmitStatus("idle");
                        setFormState({ nome: "", empresa: "", whatsapp: "", email: "", mensagemExtra: "" });
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-text-primary bg-transparent hover:bg-surface border border-grid-line transition-all duration-300"
                    >
                      Nova Simulação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {submitStatus === "error" && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex gap-2 items-center">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Por favor, preencha todos os campos obrigatórios (*) com dados válidos.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="nome" className="text-[10px] font-mono text-text-secondary uppercase">
                        Seu Nome *
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        value={formState.nome}
                        onChange={handleContactChange}
                        placeholder="Ex: João Silva"
                        disabled={submitStatus === "loading"}
                        className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="empresa" className="text-[10px] font-mono text-text-secondary uppercase">
                        Nome da Empresa
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={formState.empresa}
                        onChange={handleContactChange}
                        placeholder="Ex: Minha Empresa Ltda"
                        disabled={submitStatus === "loading"}
                        className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="whatsapp" className="text-[10px] font-mono text-text-secondary uppercase">
                        WhatsApp / Celular *
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        required
                        value={formState.whatsapp}
                        onChange={handleContactChange}
                        placeholder="Ex: (11) 99999-9999"
                        disabled={submitStatus === "loading"}
                        className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-[10px] font-mono text-text-secondary uppercase">
                        E-mail corporativo *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleContactChange}
                        placeholder="Ex: joao@empresa.com"
                        disabled={submitStatus === "loading"}
                        className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="mensagemExtra" className="text-[10px] font-mono text-text-secondary uppercase">
                      Observações adicionais (Opcional)
                    </label>
                    <textarea
                      id="mensagemExtra"
                      name="mensagemExtra"
                      value={formState.mensagemExtra}
                      onChange={handleContactChange}
                      rows={3}
                      placeholder="Ex: Desejo integrar com meu ERP local e preciso de suporte com os servidores antigos..."
                      disabled={submitStatus === "loading"}
                      className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all resize-none rounded-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className="inline-flex items-center gap-2 px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white disabled:bg-surface disabled:text-text-secondary transition-all duration-300 w-full sm:w-auto justify-center cursor-pointer"
                  >
                    {submitStatus === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Enviando Escopo...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Enviar Orçamento Estimado
                      </>
                    )}
                  </button>
                </form>
              )}
            </section>
          )}

        </div>

        {/* Sticky Invoice Panel (4 Columns) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 w-full">
          <div className="bg-surface border border-grid-line p-6 md:p-8 space-y-6">
            <h3 className="font-display font-bold text-lg text-text-primary border-b border-grid-line pb-4 flex items-center justify-between">
              <span>Orçamento Estimado</span>
              <span className="text-xs font-mono text-accent uppercase font-bold tracking-wider">// RASCUNHO v1.0</span>
            </h3>

            {/* Calculations Breakdown */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline text-xs text-text-secondary">
                <span>Setup do Projeto ({activeType.title}):</span>
                <span className="text-text-primary font-mono font-medium">R$ {activeType.priceBase.toLocaleString("pt-BR")}</span>
              </div>

              {pagesCount > activeType.basePages && (
                <div className="flex justify-between items-baseline text-xs text-text-secondary">
                  <span>Adicionais ({pagesCount - activeType.basePages} {activeType.labelPages.toLowerCase()}):</span>
                  <span className="text-text-primary font-mono font-medium">R$ {((pagesCount - activeType.basePages) * 400).toLocaleString("pt-BR")}</span>
                </div>
              )}

              {selectedIntegrations.length > 0 && (
                <div className="flex justify-between items-start text-xs text-text-secondary">
                  <span>Integrações ({selectedIntegrations.length}):</span>
                  <span className="text-text-primary font-mono font-medium text-right">
                    R$ {selectedIntegrations.reduce((sum, id) => sum + (INTEGRATIONS.find(i => i.id === id)?.price || 0), 0).toLocaleString("pt-BR")}
                  </span>
                </div>
              )}

              {isUrgent && (
                <div className="flex justify-between items-baseline text-xs text-accent">
                  <span>Taxa Fast Track (Urgência +25%):</span>
                  <span className="font-mono font-bold">R$ {Math.round((setupPrice - (setupPrice / 1.25))).toLocaleString("pt-BR")}</span>
                </div>
              )}

              <div className="border-t border-grid-line pt-4 flex justify-between items-baseline">
                <span className="text-xs font-mono text-text-secondary">INVESTIMENTO ÚNICO:</span>
                <span className="text-2xl font-display font-bold text-accent font-mono">
                  R$ {setupPrice.toLocaleString("pt-BR")}
                </span>
              </div>

              <div className="border-t border-grid-line pt-4 flex justify-between items-baseline text-xs text-text-secondary">
                <span>Suporte Mensal ({supportName}):</span>
                <span className="text-text-primary font-mono font-bold">
                  {monthlyPrice === 0 ? "R$ 0,00" : `R$ ${monthlyPrice.toLocaleString("pt-BR")}/mês`}
                </span>
              </div>
            </div>

            {/* Delivery Timeline Card */}
            <div className="bg-bg-primary/50 border border-grid-line p-4 flex items-center gap-4">
              <Clock className="w-8 h-8 text-tech-blue shrink-0" />
              <div>
                <span className="text-[9px] font-mono text-text-secondary uppercase tracking-widest block">
                  Prazo Estimado de Entrega
                </span>
                <span className="text-sm font-display font-bold text-text-primary">
                  ~ {timelineDays} dias úteis
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-grid-line">
              <button
                onClick={handleWhatsAppShare}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 cursor-pointer"
              >
                Enviar p/ WhatsApp
                <ChevronRight className="w-4.5 h-4.5" />
              </button>

              {!isSubmittingContact && (
                <button
                  onClick={() => setIsSubmittingContact(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider text-text-primary bg-transparent hover:bg-surface border border-grid-line hover:border-text-secondary/50 transition-all duration-300 cursor-pointer"
                >
                  Preencher Dados de Contato
                </button>
              )}
            </div>

            <p className="text-[10px] text-text-secondary/60 text-center leading-relaxed">
              *Esta simulação é uma estimativa operacional de custos baseada no escopo e pode variar de acordo com integrações de terceiros ou complexidades específicas.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#080A0D]/95 backdrop-blur-md border-t border-grid-line p-4 z-50 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="text-left">
          <span className="text-[9px] font-mono text-text-secondary block uppercase tracking-wider">Investimento Único</span>
          <span className="text-lg font-display font-bold text-accent font-mono">
            R$ {setupPrice.toLocaleString("pt-BR")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleWhatsAppShare}
            className="inline-flex items-center justify-center p-3 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent transition-all duration-300 cursor-pointer"
            title="Enviar para WhatsApp"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="w-4 h-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </button>
          {!isSubmittingContact ? (
            <button
              onClick={() => {
                setIsSubmittingContact(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-text-primary bg-surface/50 border border-grid-line hover:border-accent hover:text-accent transition-all duration-300 cursor-pointer"
            >
              Contato
            </button>
          ) : (
            <button
              onClick={() => {
                setIsSubmittingContact(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-text-primary bg-surface/50 border border-grid-line hover:border-accent hover:text-accent transition-all duration-300 cursor-pointer"
            >
              Simulador
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
