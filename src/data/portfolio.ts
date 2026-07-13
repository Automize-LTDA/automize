export interface ProjectCase {
  id: string;
  name: string;
  segment: string;
  challenge: string;
  solution: string;
  technologies: string[];
  expectedResult: string;
  metrics: { label: string; value: string }[];
  mockData: any; // Used to render interactive desktop/mobile preview elements in UI
}

export const portfolioData: ProjectCase[] = [
  {
    id: "sistema-relatorios",
    name: "Sistema de Relatórios Empresariais",
    segment: "Operações & Logística",
    challenge: "Equipe de campo registrava vistorias, avarias e materiais em formulários de papel e planilhas desconexas, atrasando a exportação de relatórios técnicos em até 5 dias úteis e gerando erros frequentes de inventário.",
    solution: "Desenvolvimento de um sistema web progressivo (PWA) de relatórios em tempo real. Permite que técnicos registrem visitas com upload de imagens offline, marquem avarias em diagramas interativos, controlem materiais e exportem PDFs customizados em um clique.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "IndexedDB (Offline)", "PDF Generator API"],
    expectedResult: "Redução do tempo de geração de relatórios de 5 dias para menos de 30 segundos, eliminação total de perda de dados e digitalização completa de 48.000 folhas/ano.",
    metrics: [
      { label: "Tempo de Emissão", value: "-99%" },
      { label: "Precisão de Inventário", value: "100%" },
      { label: "Economia Operacional", value: "R$ 45k/ano" }
    ],
    mockData: {
      reports: [
        { id: "REP-402", site: "Terminal Alpha", inspector: "J. Silva", status: "Concluído", date: "Hoje" },
        { id: "REP-401", site: "Galpão Central", inspector: "M. Souza", status: "Concluído", date: "Ontem" },
        { id: "REP-400", site: "Docas Leste", inspector: "R. Santos", status: "Em Revisão", date: "10/07" }
      ],
      activeInspection: {
        site: "Terminal Alpha",
        checkedItems: 14,
        totalItems: 14,
        anomaliesFound: 2,
        notes: "Avaria leve na coluna B3 identificada e fotografada."
      }
    }
  },
  {
    id: "sistema-agendamento",
    name: "Sistema de Agendamento Inteligente",
    segment: "Serviços & Finanças",
    challenge: "Processo manual de agendamento por WhatsApp causava conflitos de horários, alta taxa de no-show (clientes que faltavam) e ocupava 3 horas diárias da equipe de atendimento apenas coordenando calendários.",
    solution: "Criação de uma plataforma de agendamento autônoma. O cliente escolhe o serviço, o profissional e o horário disponível em tempo real, efetua o pagamento integrado (Pix/Cartão) e recebe lembretes automáticos via WhatsApp.",
    technologies: ["React", "TypeScript", "Framer Motion", "Google Calendar API", "Gateway Asaas"],
    expectedResult: "Redução de 85% no no-show de clientes, liberação total da equipe de suporte para tarefas estratégicas e aumento na conversão de agendamentos fora do horário comercial.",
    metrics: [
      { label: "Taxa de No-Show", value: "-85%" },
      { label: "Automação de Agendas", value: "100%" },
      { label: "Horas Salvas / Mês", value: "90h" }
    ],
    mockData: {
      calendar: [
        { time: "09:00", client: "Amanda Lima", service: "Consultoria UX", status: "Confirmado" },
        { time: "10:30", client: "Bruno Costa", service: "Setup Inicial", status: "Pago" },
        { time: "14:00", client: "Carlos Eduardo", service: "Auditoria de Fluxo", status: "Pendente" }
      ],
      nextSlot: "Hoje às 15:30 (Disponível)"
    }
  },
  {
    id: "comercio-eletronico",
    name: "Comércio Eletrônico B2B Integrado",
    segment: "Vendas & Distribuição",
    challenge: "Lojas físicas e representantes faziam pedidos por e-mail e planilhas Excel. Havia frequente falta de sincronia de estoque, preços desatualizados e redigitação manual de pedidos no ERP corporativo.",
    solution: "Desenvolvimento de um portal de vendas B2B leve, otimizado para celulares, com catálogo dinâmico de produtos, tabela de preços personalizada para cada cliente, carrinho inteligente e integração imediata de pedidos com o ERP via API.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST API", "Webhooks / ERP"],
    expectedResult: "Sincronização instantânea de estoque, faturamento automático em menos de 10 minutos após o pedido e redução drástica em erros de digitação e devoluções.",
    metrics: [
      { label: "Erros de Faturamento", value: "-98%" },
      { label: "Sincronia de Estoque", value: "100%" },
      { label: "Faturamento Médio", value: "+22%" }
    ],
    mockData: {
      products: [
        { name: "Módulo Sensor Pro", stock: 142, price: "R$ 290,00" },
        { name: "Controlador Digital v4", stock: 89, price: "R$ 410,00" },
        { name: "Cabo de Conexão Rápida", stock: 1200, price: "R$ 35,00" }
      ],
      cartCount: 3,
      totalOrder: "R$ 1.545,00"
    }
  },
  {
    id: "dashboard-operacional",
    name: "Dashboard Operacional Consolidado",
    segment: "Gestão & Métricas",
    challenge: "Diretoria não conseguia mensurar o desempenho das operações em tempo real, tendo que esperar relatórios semanais que demandavam compilar dados de três ferramentas diferentes.",
    solution: "Criação de um dashboard administrativo unificado. Consolida informações de faturamento, tickets de atendimento abertos no WhatsApp, produtividade do time e status de servidores em um painel interativo com atualizações em tempo real.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts / SVG", "Websockets API"],
    expectedResult: "Visibilidade em tempo real para tomada de decisões imediatas, alertas automáticos quando métricas saem do padrão e centralização de 3 painéis em 1.",
    metrics: [
      { label: "Tempo de Decisão", value: "Realtime" },
      { label: "Sistemas Integrados", value: "3 em 1" },
      { label: "Alertas Automáticos", value: "Ativos" }
    ],
    mockData: {
      stats: { revenue: "R$ 124.800", activeUsers: 412, systemLoad: "0.24%" },
      chartData: [
        { label: "Seg", valor: 85 },
        { label: "Ter", valor: 90 },
        { label: "Qua", valor: 88 },
        { label: "Qui", valor: 95 },
        { label: "Sex", valor: 104 }
      ]
    }
  }
];
