export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: "A Automize utiliza templates prontos?",
    answer: "Não. Cada projeto é projetado e desenvolvido do zero para atender às necessidades específicas do seu negócio. Não utilizamos temas prontos do WordPress ou templates genéricos que limitam a expansão do seu sistema ou prejudicam a velocidade de carregamento."
  },
  {
    question: "Quanto tempo demora para desenvolver um projeto?",
    answer: "O prazo varia conforme a complexidade. Landing pages estratégicas costumam ser entregues em 10 a 15 dias. Sites institucionais mais robustos tomam entre 20 a 30 dias. Sistemas personalizados e dashboards sob medida dependem do escopo funcional, variando de 30 a 60 dias úteis."
  },
  {
    question: "É possível integrar o sistema ao WhatsApp?",
    answer: "Sim. Criamos integrações com a API oficial do WhatsApp Business ou via gateways confiáveis para automação de notificações de vendas, envio de faturas, alertas de agendamento, envio de relatórios e fluxos inteligentes de autoatendimento."
  },
  {
    question: "Vocês desenvolvem o painel administrativo?",
    answer: "Sim, sempre que necessário. Desenvolvemos painéis administrativos personalizados para que sua equipe possa gerenciar dados, usuários, cadastros, produtos e relatórios de maneira autônoma, sem depender de linhas de código ou suporte técnico constante."
  },
  {
    question: "O projeto funciona em celular e tablets?",
    answer: "Sim. Todos os projetos são concebidos sob a premissa de responsividade total. Isso significa que a interface é otimizada de ponta a ponta para entregar uma experiência fluida, rápida e de alta usabilidade tanto em telas móveis quanto em computadores desktop."
  },
  {
    question: "É possível integrar meios de pagamento?",
    answer: "Sim. Integramos os sistemas com os principais gateways de pagamento do mercado (Stripe, Asaas, Pix, Mercado Pago, Pagar.me), permitindo cobranças avulsas, recorrentes (assinaturas) e geração automática de chaves Pix ou faturas em PDF."
  },
  {
    question: "A Automize oferece suporte e manutenção?",
    answer: "Sim. Fornecemos suporte pós-lançamento estruturado para garantir que seu sistema permaneça seguro, atualizado e online. Também oferecemos contratos de manutenção mensal para melhorias contínuas e atualizações de segurança."
  },
  {
    question: "Posso solicitar novas funcionalidades depois do projeto concluído?",
    answer: "Com certeza. A arquitetura modular do nosso código (desenvolvido em React e TypeScript) é planejada desde o primeiro dia para permitir evolução contínua. Você pode adicionar novas etapas, integrações e módulos conforme a operação da sua empresa crescer."
  },
  {
    question: "Como funciona a definição do orçamento?",
    answer: "Iniciamos com um diagnóstico gratuito para entender seus processos, problemas e objetivos operacionais. Com base nisso, propomos uma estrutura de escopo e precificação justa. Não cobramos valores genéricos porque cada operação exige complexidades e integrações distintas."
  },
  {
    question: "Onde o projeto ficará hospedado?",
    answer: "Nós auxiliamos na contratação e configuração de provedores de nuvem de ponta (Vercel, Netlify, AWS ou VPS dedicada), de modo que o projeto e os bancos de dados fiquem sob a titularidade direta da sua empresa, garantindo total soberania tecnológica."
  }
];
