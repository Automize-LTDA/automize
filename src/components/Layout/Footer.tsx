import React from "react";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-grid-line bg-bg-secondary relative z-10 pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Tagline */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <img src="/logo.png" alt="Automize" className="h-8 w-auto object-contain mb-4" />
              <p className="text-text-secondary text-sm max-w-sm leading-relaxed mb-6">
                Desenvolvimento de projetos web de alto impacto e automações empresariais personalizadas. Transformamos processos manuais em eficiência operacional e escala digital.
              </p>
            </div>
            <div className="text-xs font-mono text-text-secondary uppercase tracking-widest">
              Automize — Ideias transformadas em sistemas.
            </div>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="text-xs font-mono text-text-primary uppercase tracking-widest mb-4">Navegação</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-200">Início</a>
              </li>
              <li>
                <a href="#servicos" className="text-text-secondary hover:text-text-primary transition-colors duration-200">Serviços</a>
              </li>
              <li>
                <a href="#portfolio" className="text-text-secondary hover:text-text-primary transition-colors duration-200">Projetos</a>
              </li>
              <li>
                <a href="#contato" className="text-text-secondary hover:text-text-primary transition-colors duration-200">Contatos</a>
              </li>
            </ul>
          </div>

          {/* Socials & Direct Contact */}
          <div>
            <h4 className="text-xs font-mono text-text-primary uppercase tracking-widest mb-4">Conecte-se</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors duration-200">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-tech-blue"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors duration-200">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://wa.me/5581999374666" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors duration-200">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="w-4 h-4 text-accent">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Falar no WhatsApp
                </a>
              </li>
              <li className="text-text-secondary pt-2">
                <span className="block text-xs font-mono">Contato Direto</span>
                <a href="mailto:contato@automize.com.br" className="text-text-primary hover:text-accent font-medium text-xs">
                  contato@automize.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and legal notes */}
        <div className="pt-8 border-t border-grid-line flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-secondary font-mono">
          <div>
            &copy; {currentYear} Automize. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacidade" className="hover:text-text-primary transition-colors duration-200">Política de Privacidade</a>
            <a href="#termos" className="hover:text-text-primary transition-colors duration-200">Termos de Uso</a>
            <button
              onClick={handleScrollTop}
              className="flex items-center gap-1.5 hover:text-text-primary transition-colors duration-200 border border-grid-line px-2.5 py-1 hover:border-accent group"
              aria-label="Voltar para o topo"
            >
              Voltar ao topo
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
