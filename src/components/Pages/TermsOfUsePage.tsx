import React from "react";
import { ArrowLeft, Scale, Edit3, ShieldAlert } from "lucide-react";

interface TermsOfUsePageProps {
  onBackToHome: () => void;
}

export const TermsOfUsePage: React.FC<TermsOfUsePageProps> = ({ onBackToHome }) => {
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
          // REGRAS OPERACIONAIS E LEGAIS
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
          Termos de Uso
        </h1>
        <p className="text-sm md:text-base text-text-secondary leading-relaxed">
          Última atualização: Julho de 2026. Ao navegar pelo site da Automize ou simular orçamentos em nossa plataforma, você concorda expressamente com os seguintes termos e condições de uso.
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-sm md:text-base text-text-secondary leading-relaxed font-sans">

        {/* Card highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
          <div className="bg-surface/30 border border-grid-line p-5">
            <Scale className="w-5 h-5 text-accent mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Simulação Informativa</h3>
            <p className="text-xs">O simulador gera estimativas preliminares e não constitui contrato comercial imediato.</p>
          </div>
          <div className="bg-surface/30 border border-grid-line p-5">
            <Edit3 className="w-5 h-5 text-tech-blue mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Propriedade Intelectual</h3>
            <p className="text-xs">Todo o código, design e marca da Automize são de propriedade exclusiva protegida.</p>
          </div>
          <div className="bg-surface/30 border border-grid-line p-5">
            <ShieldAlert className="w-5 h-5 text-accent mb-3" />
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase tracking-wider mb-2">Uso Autorizado</h3>
            <p className="text-xs">É proibido usar raspadores ou tentar injetar códigos maliciosos na plataforma.</p>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            1. Natureza das Estimativas Virtuais
          </h2>
          <p>
            O simulador interativo de orçamento virtual presente nesta plataforma é uma ferramenta de auxílio estratégico desenvolvida para fornecer estimativas preliminares com base em escopos operacionais comuns.
          </p>
          <p>
            <strong>Importante:</strong> Os valores, prazos e cronogramas exibidos em tempo real na ferramenta são informativos e estão sujeitos a alterações após a realização de uma reunião de viabilidade técnica. Uma proposta comercial juridicamente vinculante só existirá após assinatura de contrato formal de prestação de serviços de desenvolvimento entre as partes.
          </p>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            2. Propriedade Intelectual e Direitos Autorais
          </h2>
          <p>
            Todos os componentes deste site, incluindo mas não se limitando ao design da interface, logotipos, ilustrações, códigos-fonte em React/TypeScript, CSS estrutural, textos explicativos e algoritmos de cálculo, são protegidos pelas leis nacionais e internacionais de direitos autorais e propriedade intelectual, pertencendo exclusivamente à Automize.
          </p>
          <p>
            A cópia, reprodução parcial ou integral, redistribuição ou engenharia reversa de qualquer parte desta plataforma é estritamente proibida sem consentimento prévio por escrito.
          </p>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            3. Conduta do Usuário
          </h2>
          <p>
            Ao utilizar nossa plataforma, você se compromete a:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-1.5 text-xs md:text-sm">
            <li>Fornecer informações de contato (nome, e-mail, telefone) reais e atualizadas ao preencher a solicitação de contato.</li>
            <li>Não utilizar bots, scrapers, aranhas de busca ou qualquer ferramenta automatizada para extrair dados da plataforma de forma massiva.</li>
            <li>Não realizar engenharia reversa no simulador de preços ou tentar forçar a injeção de scripts maliciosos nos formulários.</li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-grid-line pt-6">
          <h2 className="text-lg md:text-xl font-display font-bold text-text-primary">
            4. Limitação de Responsabilidade
          </h2>
          <p>
            Em nenhuma circunstância a Automize ou seus colaboradores serão responsáveis por quaisquer danos indiretos, lucros cessantes, perdas de dados ou interrupção de negócios decorrentes do uso ou da impossibilidade de uso desta plataforma. Nos esforçamos para manter todas as informações de preço e ferramentas operando 24/7 com estabilidade máxima, mas não garantimos que a plataforma estará completamente livre de bugs, oscilações de rede ou falhas momentâneas de servidores.
          </p>
        </section>
      </div>
    </div>
  );
};
