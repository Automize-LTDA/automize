export interface SimulatorStep {
  label: string;
  description: string;
  type: "trigger" | "process" | "notify" | "result";
}

export interface SimulatorFlow {
  id: string;
  name: string;
  iconName: string; // mapped to lucide icons in component
  steps: SimulatorStep[];
}

export const simulatorData: SimulatorFlow[] = [
  {
    id: "atendimento",
    name: "Atendimento",
    iconName: "MessageSquare",
    steps: [
      { label: "Cliente envia uma mensagem", description: "Contato chega no WhatsApp fora do horário comercial", type: "trigger" },
      { label: "Triagem por IA / Regras", description: "Sistema identifica o assunto e consulta o banco de dados", type: "process" },
      { label: "Redirecionamento / Ticket", description: "WhatsApp envia resposta inicial e abre ticket no CRM", type: "notify" },
      { label: "Suporte Instantâneo", description: "Cliente recebe links de ajuda ou agendamento de chamada", type: "result" }
    ]
  },
  {
    id: "vendas",
    name: "Vendas",
    iconName: "TrendingUp",
    steps: [
      { label: "Lead preenche formulário", description: "Novo lead demonstra interesse na landing page", type: "trigger" },
      { label: "Distribuição e Registro", description: "Lead é cadastrado no CRM e atribuído a um vendedor ativo", type: "process" },
      { label: "Alerta no Slack/WhatsApp", description: "Vendedor recebe notificação com detalhes e histórico do lead", type: "notify" },
      { label: "Venda Rápida", description: "Vendedor liga para o lead em menos de 5 minutos", type: "result" }
    ]
  },
  {
    id: "agendamento",
    name: "Agendamento",
    iconName: "Calendar",
    steps: [
      { label: "Cliente escolhe horário", description: "Horário é selecionado no portal de agendamentos", type: "trigger" },
      { label: "Bloqueio e Integração", description: "Calendário do profissional é bloqueado e link do Google Meet é criado", type: "process" },
      { label: "Confirmação & Lembretes", description: "Disparo automático de confirmação e alertas pré-reunião", type: "notify" },
      { label: "Reunião Concluída", description: "Cliente comparece pontualmente sem atrasos ou esquecimento", type: "result" }
    ]
  },
  {
    id: "cobranca",
    name: "Cobrança",
    iconName: "DollarSign",
    steps: [
      { label: "Fatura vence em 2 dias", description: "Sistema identifica faturas não pagas próximas ao vencimento", type: "trigger" },
      { label: "Geração de PIX e Alerta", description: "Criação de link de pagamento Pix Copia e Cola atualizado", type: "process" },
      { label: "Notificação Amigável", description: "WhatsApp envia o aviso e o código Pix direto para o cliente", type: "notify" },
      { label: "Caixa em Dia", description: "Pagamento é compensado e baixado no ERP de forma autônoma", type: "result" }
    ]
  },
  {
    id: "relatorios",
    name: "Relatórios",
    iconName: "FileText",
    steps: [
      { label: "Fim do mês operacional", description: "Data de consolidação de relatórios mensais é atingida", type: "trigger" },
      { label: "Compilação de APIs", description: "Agregador de dados reúne informações financeiras e operacionais", type: "process" },
      { label: "Geração de PDF e Envio", description: "Geração automática do PDF estratégico e upload em nuvem", type: "notify" },
      { label: "Decisões Precisas", description: "Diretores recebem o relatório consolidado por e-mail", type: "result" }
    ]
  },
  {
    id: "cadastro-clientes",
    name: "Cadastro de clientes",
    iconName: "UserPlus",
    steps: [
      { label: "Nova venda aprovada", description: "Gateway acusa confirmação de pagamento", type: "trigger" },
      { label: "Criação de Conta", description: "Acesso à plataforma é criado e dados pessoais são registrados", type: "process" },
      { label: "Disparo de Boas-Vindas", description: "Envio automático de credenciais de login e guia de onboarding", type: "notify" },
      { label: "Cliente Ativo", description: "Cliente começa a usar o sistema sem intervenção humana", type: "result" }
    ]
  },
  {
    id: "acompanhamento-pedidos",
    name: "Acompanhamento",
    iconName: "Truck",
    steps: [
      { label: "Status do pedido atualiza", description: "Transportadora altera status do pacote no rastreio", type: "trigger" },
      { label: "Sincronização de Painel", description: "Banco de dados interno e status da compra são atualizados", type: "process" },
      { label: "Notificação de Rastreio", description: "WhatsApp avisa o cliente que o pedido saiu para entrega", type: "notify" },
      { label: "Cliente Satisfeito", description: "Entrega recebida com transparência e sem dúvidas no suporte", type: "result" }
    ]
  },
  {
    id: "comunicacao-interna",
    name: "Comunicação Interna",
    iconName: "Users",
    steps: [
      { label: "Servidor cai ou falha", description: "Monitor de integridade (uptime) detecta falha no sistema", type: "trigger" },
      { label: "Diagnóstico Rápido", description: "Sistema captura logs de erro e localiza o arquivo afetado", type: "process" },
      { label: "Alerta no Discord/Slack", description: "Equipe de engenharia é notificada com urgência máxima", type: "notify" },
      { label: "Instabilidade Resolvida", description: "Correção é aplicada rapidamente antes que afete os clientes", type: "result" }
    ]
  }
];
