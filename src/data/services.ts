export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  technicalInfo: string;
}

export const servicesData: Service[] = [
  {
    id: "sites-estrategicos",
    number: "01",
    title: "Sites estratégicos",
    description: "Sites institucionais criados para posicionar a marca, apresentar valor real e transformar visitas em oportunidades comerciais concretas.",
    deliverables: ["Arquitetura de informação", "UX/UI Design sob medida", "Desenvolvimento responsivo", "Otimização SEO técnica"],
    technicalInfo: "SSG (Static Site Generation) / React / Desempenho Grade A no Lighthouse"
  },
  {
    id: "landing-pages",
    number: "02",
    title: "Landing pages",
    description: "Páginas focadas em campanhas, lançamentos, captação qualificada de leads e maximização de conversões com copywriting agressivo.",
    deliverables: ["Copywriting de conversão", "Estrutura de conversão rápida", "Formulários inteligentes", "Análise de comportamento do usuário"],
    technicalInfo: "Integração instantânea com CRM / Rastreamento avançado (Pixel, Analytics)"
  },
  {
    id: "sistemas-personalizados",
    number: "03",
    title: "Sistemas personalizados",
    description: "Plataformas criadas especificamente para substituir planilhas complexas, processos improvisados e ferramentas desconectadas do seu negócio.",
    deliverables: ["Painéis administrativos customizados", "Gestão de níveis de acesso (RBAC)", "Relatórios e exportação de dados", "Banco de dados relacional robusto"],
    technicalInfo: "Bancos de dados SQL/NoSQL / APIs RESTful protegidas / Arquitetura modular"
  },
  {
    id: "dashboards-empresariais",
    number: "04",
    title: "Dashboards empresariais",
    description: "Informações estratégicas e operacionais cruciais consolidadas em uma interface clara, altamente visual e acionável para tomadas de decisão.",
    deliverables: ["Indicadores chave de performance (KPIs)", "Gráficos interativos em tempo real", "Filtros avançados e buscas rápidas", "Controle operacional unificado"],
    technicalInfo: "Visualização interativa de dados / Gráficos de alta performance"
  },
  {
    id: "automacoes",
    number: "05",
    title: "Automações",
    description: "Fluxos de trabalho inteligentes criados para eliminar tarefas operacionais repetitivas e acelerar o atendimento de leads e clientes.",
    deliverables: ["Disparos automáticos no WhatsApp", "Integrações via Webhooks e APIs", "Notificações e alertas internos", "Sincronização de dados entre CRM e ERP"],
    technicalInfo: "N8N / Make / APIs do WhatsApp Business / Webhooks em tempo real"
  },
  {
    id: "comercio-digital",
    number: "06",
    title: "Comércio digital",
    description: "Experiências completas de e-commerce projetadas para apresentar produtos, receber pedidos com fricção zero e gerenciar pagamentos seguros.",
    deliverables: ["Catálogo digital rápido", "Carrinho e checkout simplificado", "Gestão integrada de pedidos", "Integração com gateways de pagamento"],
    technicalInfo: "Gateways (Stripe, Asaas, Mercado Pago) / Cálculo de frete / Cupons dinâmicos"
  }
];
