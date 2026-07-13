import { ArrowLeft, Shield, Lock, Eye } from "lucide-react";

interface PrivacyPolicyPageProps {
  onBackToHome: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBackToHome }) => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 md:px-8 text-left">
      {/* Back to Home Button */}
      <button 
        onClick={onBackToHome}
        className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent transition-colors mb-8 cursor-pointer focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4" />
        VOLTAR PARA HOME
      </button>

      {/* Header */}
      <div className="mb-12 border-b border-grid-line pb-8">
        <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
          // SEGURANÇA E TRANSPARÊNCIA
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
          Política de Privacidade
        </h1>
        <p className="text-sm md:text-base text-text-secondary leading-relaxed">
          Última atualização: Julho de 2026. Esta política descreve como coletamos, usamos e protegemos suas informações ao navegar ou interagir com a plataforma Automize.
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-sm md:text-base text-text-secondary leading-relaxed font-sans">
        
        {/* Card highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
          <div className="bg-surface/30 border border-grid-line p-5">
            <Shield className="w-5 h-5 text-accent mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Dados Protegidos</h3>
            <p className="text-xs">Armazenamento sob criptografia AES-256 e políticas rigorosas de acesso.</p>
          </div>
          <div className="bg-surface/30 border border-grid-line p-5">
            <Lock className="w-5 h-5 text-tech-blue mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Zero Spam</h3>
            <p className="text-xs">Seus dados de contato são usados apenas para simulação e diagnóstico técnico.</p>
          </div>
          <div className="bg-surface/30 border border-grid-line p-5">
            <Eye className="w-5 h-5 text-accent mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Transparência</h3>
            <p className="text-xs">Solicite a exclusão ou alteração de seus dados a qualquer momento por e-mail.</p>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary flex items-center gap-2">
            1. Coleta de Informações
          </h2>
          <p>
            Coletamos informações essenciais para simular e fornecer orçamentos de tecnologia de forma personalizada. Isso inclui:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-1.5 text-xs md:text-sm">
            <li><strong>Dados Cadastrais:</strong> Nome completo, e-mail corporativo, número de WhatsApp/celular e nome da empresa fornecidos por você nos formulários.</li>
            <li><strong>Dados de Simulação:</strong> O escopo, número de telas, integrações selecionadas e estimativas geradas no simulador de preços virtual.</li>
            <li><strong>Metadados de Navegação:</strong> Endereço IP, tipo de navegador, páginas acessadas e tempo de permanência para fins de análise técnica e otimização.</li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            2. Uso dos Dados
          </h2>
          <p>
            Utilizamos as informações coletadas para as seguintes finalidades legítimas:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-1.5 text-xs md:text-sm">
            <li>Elaborar e enviar a proposta comercial simulada no orçamentador virtual.</li>
            <li>Entrar em contato via WhatsApp ou e-mail para agendamento de reuniões técnicas de diagnóstico.</li>
            <li>Melhorar continuamente a experiência do usuário e os algoritmos de cálculo do simulador.</li>
            <li>Garantir a segurança operacional e prevenir tentativas de fraude ou abusos em nossos sistemas.</li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            3. Compartilhamento e Proteção de Dados
          </h2>
          <p>
            A Automize <strong>não comercializa</strong>, aluga ou compartilha suas informações pessoais com terceiros para fins publicitários. Os dados podem ser compartilhados apenas com provedores de infraestrutura de nuvem confiáveis (como servidores de hospedagem e APIs de e-mail/WhatsApp) necessários para a entrega dos nossos serviços, sob rígidas obrigações de confidencialidade.
          </p>
          <p>
            Adotamos medidas administrativas e técnicas de segurança da informação (incluindo HTTPS, firewalls e criptografia) para mitigar riscos de perda, acesso não autorizado ou divulgação inadequada.
          </p>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            4. Seus Direitos (LGPD)
          </h2>
          <p>
            Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), você possui direitos assegurados sobre seus dados pessoais:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-1.5 text-xs md:text-sm">
            <li>Confirmação da existência de tratamento dos dados em nosso banco.</li>
            <li>Acesso facilitado aos seus dados coletados.</li>
            <li>Correção de informações incompletas, inexatas ou desatualizadas.</li>
            <li>Eliminação definitiva de dados pessoais tratados com o seu consentimento anterior.</li>
          </ul>
          <p className="text-xs md:text-sm pt-2">
            Para exercer esses direitos, basta enviar uma mensagem formal para o nosso encarregado de dados no e-mail: <a href="mailto:privacidade@automize.com.br" className="text-accent underline">privacidade@automize.com.br</a>.
          </p>
        </section>
      </div>
    </div>
  );
};
