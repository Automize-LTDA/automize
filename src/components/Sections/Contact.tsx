import React, { useState } from "react";
import { MessageSquare, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    nome: "",
    empresa: "",
    whatsapp: "",
    email: "",
    tipoProjeto: "ainda-nao-sei",
    orcamento: "nao-definido",
    descricao: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formState.nome || !formState.email || !formState.descricao) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    // Simulate database/API submit latency
    setTimeout(() => {
      setStatus("success");
      setFormState({
        nome: "",
        empresa: "",
        whatsapp: "",
        email: "",
        tipoProjeto: "ainda-nao-sei",
        orcamento: "nao-definido",
        descricao: "",
      });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="relative py-12 md:py-16 overflow-hidden z-10 border-b border-grid-line bg-bg-secondary">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Copywriting & Direct Links */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="text-[10px] font-mono text-accent bg-accent/10 border border-accent/20 px-3 py-1 uppercase tracking-widest block w-fit">
              INICIAR DIAGNÓSTICO
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1]">
              Existe um processo no seu negócio que já deveria estar automatizado.
            </h2>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Conte o que está consumindo tempo, causando retrabalho ou impedindo sua empresa de crescer. A Automize transforma esse problema operacional em uma solução digital estruturada.
            </p>

            <div className="border-t border-grid-line pt-6 space-y-4">
              <span className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                Prefere atendimento imediato?
              </span>
              <a
                href="https://wa.me/5581999374666"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 w-full sm:w-auto justify-center"
              >
                <MessageSquare className="w-4.5 h-4.5" />
                Falar com especialista no WhatsApp
              </a>
              <span className="block text-[10px] text-text-secondary/60 font-mono">
                Tempo de resposta médio: 15 minutos.
              </span>
            </div>
          </div>

          {/* Right Column - Contact Form Sandbox */}
          <div className="lg:col-span-7 bg-bg-primary border border-grid-line p-6 md:p-8 relative">
            <div className="absolute top-0 right-0 p-2.5 font-mono text-[9px] text-text-secondary/40 pointer-events-none">
              FORM_SECURE // AES_256
            </div>

            {status === "success" ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-accent shadow-[0_0_12px_rgba(182,255,59,0.3)]" />
                <h3 className="font-display font-bold text-xl text-text-primary">
                  Diagnóstico enviado com sucesso!
                </h3>
                <p className="text-sm text-text-secondary max-w-sm">
                  Recebemos seus dados. Nosso arquiteto de soluções entrará em contato via WhatsApp ou e-mail nas próximas horas para agendar o diagnóstico detalhado.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-4 py-2 font-mono text-xs text-text-secondary hover:text-text-primary border border-grid-line transition-colors"
                >
                  Enviar outra solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {status === "error" && (
                  <div className="bg-red-950/20 border border-red-500/30 p-4 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                    <span>Por favor, preencha todos os campos obrigatórios (Nome, E-mail e Descrição do problema).</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="nome" className="text-[10px] font-mono text-text-secondary uppercase">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formState.nome}
                      onChange={handleChange}
                      placeholder="Ex: João Silva"
                      disabled={status === "loading"}
                      className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all"
                    />
                  </div>

                  {/* Company field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="empresa" className="text-[10px] font-mono text-text-secondary uppercase">
                      Nome da Empresa
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      value={formState.empresa}
                      onChange={handleChange}
                      placeholder="Ex: Minha Empresa SA"
                      disabled={status === "loading"}
                      className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all"
                    />
                  </div>

                  {/* Whatsapp field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="whatsapp" className="text-[10px] font-mono text-text-secondary uppercase">
                      WhatsApp / Celular
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      value={formState.whatsapp}
                      onChange={handleChange}
                      placeholder="Ex: (11) 99999-9999"
                      disabled={status === "loading"}
                      className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono text-text-secondary uppercase">
                      E-mail Corporativo *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="Ex: joao@empresa.com.br"
                      disabled={status === "loading"}
                      className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Project type select */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tipoProjeto" className="text-[10px] font-mono text-text-secondary uppercase">
                      Tipo de Projeto
                    </label>
                    <select
                      id="tipoProjeto"
                      name="tipoProjeto"
                      value={formState.tipoProjeto}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="bg-surface border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                    >
                      <option value="site-institucional">Site Institucional</option>
                      <option value="landing-page">Landing Page de Conversão</option>
                      <option value="loja-virtual">Loja Virtual (E-commerce)</option>
                      <option value="sistema-personalizado">Sistema Administrativo</option>
                      <option value="dashboard">Dashboard de Métricas</option>
                      <option value="automacao">Automação de Tarefas</option>
                      <option value="ainda-nao-sei">Ainda não sei meu escopo</option>
                    </select>
                  </div>

                  {/* Budget select */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="orcamento" className="text-[10px] font-mono text-text-secondary uppercase">
                      Orçamento Estimado
                    </label>
                    <select
                      id="orcamento"
                      name="orcamento"
                      value={formState.orcamento}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="bg-surface border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                    >
                      <option value="sob-consulta">Não definido / Sob consulta</option>
                      <option value="ate-10k">Até R$ 10.000</option>
                      <option value="10k-25k">R$ 10.000 a R$ 25.000</option>
                      <option value="25k-50k">R$ 25.000 a R$ 50.000</option>
                      <option value="mais-50k">Acima de R$ 50.000</option>
                    </select>
                  </div>
                </div>

                {/* Problem description textarea */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="descricao" className="text-[10px] font-mono text-text-secondary uppercase">
                    Descreva o processo manual ou problema a ser resolvido *
                  </label>
                  <textarea
                    id="descricao"
                    name="descricao"
                    required
                    value={formState.descricao}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Ex: Gastamos 2 horas diárias copiando dados de planilhas para enviar ordens de serviço por e-mail..."
                    disabled={status === "loading"}
                    className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2 text-xs md:text-sm text-text-primary focus:outline-none transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      PROCESSANDO DIAGNÓSTICO...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      ENVIAR DIAGNÓSTICO
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
