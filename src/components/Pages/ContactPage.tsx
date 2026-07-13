import React, { useState } from "react";
import { ArrowLeft, Mail, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ContactPageProps {
  onBackToHome: () => void;
}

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

export const ContactPage: React.FC<ContactPageProps> = ({ onBackToHome }) => {
  const [formState, setFormState] = useState({
    nome: "",
    empresa: "",
    whatsapp: "",
    email: "",
    descricao: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formState.nome || !formState.email || !formState.whatsapp || !formState.descricao) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    // Simulate database/API submit latency
    setTimeout(() => {
      setStatus("success");

      console.log("[ContactPage] handleSubmit triggered message generation");
      const lines: string[] = [
        `${icons.robot} *AUTOMIZE CHATBOT — NOVO CONTATO* ${icons.robot}`,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        `${icons.user} *Nome:* ${formState.nome}`,
        `${icons.building} *Empresa:* ${formState.empresa || "Não informada"}`,
        `${icons.email} *E-mail:* ${formState.email}`,
        `${icons.phone} *WhatsApp:* ${formState.whatsapp}`,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        `${icons.chat} *Mensagem/Escopo:*`,
        `"${formState.descricao}"`,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        `${icons.calendar} *Enviado em:* ${new Date().toLocaleDateString("pt-BR")}`
      ];
      console.log("[ContactPage] lines array populated. Has corrupted?", lines.join("\n").includes("\uFFFD"));

      const mensagem = lines.join("\n");
      console.log("[ContactPage] merged message:", mensagem, "Has corrupted?", mensagem.includes("\uFFFD"));

      // Detecta se a mensagem já está corrompida.
      if (mensagem.includes("\uFFFD")) {
        console.error("A mensagem contém caracteres corrompidos:", mensagem);
        return;
      }

      const url = new URL("https://wa.me/5581999374666");
      url.searchParams.set("text", mensagem);
      console.log("[ContactPage] final URL searchParams text:", url.searchParams.get("text"), "Has corrupted?", url.searchParams.get("text")?.includes("\uFFFD"));

      window.open(url.toString(), "_blank", "noopener,noreferrer");

      setFormState({
        nome: "",
        empresa: "",
        whatsapp: "",
        email: "",
        descricao: "",
      });
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (e.target.name === "whatsapp") {
      value = formatWhatsApp(value);
    }
    setFormState({
      ...formState,
      [e.target.name]: value,
    });
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 md:px-8 text-left">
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
          // CANAL DE ATENDIMENTO
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
          Fale com nosso time
        </h1>
        <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl">
          Seja para tirar dúvidas técnicas ou para agendar uma reunião sobre o seu projeto, envie seus dados ou entre em contato diretamente pelo WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column - Copywriting & Direct Links (5 Columns) */}
        <div className="lg:col-span-5 text-left space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-text-primary tracking-tight">
              Vamos projetar o seu sistema.
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Conte-nos o que você busca desenvolver, as integrações que precisa ou o processo manual que deseja automatizar. Nossa equipe analisará e responderá rapidamente.
            </p>
          </div>

          <div className="border-t border-grid-line pt-8 space-y-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-none border border-grid-line bg-surface/50 flex items-center justify-center text-accent shrink-0">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              <div>
                <span className="block text-[10px] font-mono text-text-secondary uppercase">WhatsApp Corporativo</span>
                <a
                  href="https://wa.me/5581999374666"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-text-primary hover:text-accent transition-colors"
                >
                  +55 (81) 9 9937-4666
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-none border border-grid-line bg-surface/50 flex items-center justify-center text-tech-blue shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <span className="block text-[10px] font-mono text-text-secondary uppercase">E-mail Comercial</span>
                <a
                  href="mailto:contato@automize.com.br"
                  className="text-sm font-bold text-text-primary hover:text-accent transition-colors"
                >
                  contato@automize.com.br
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-none border border-grid-line bg-surface/50 flex items-center justify-center text-text-secondary shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div>
                <span className="block text-[10px] font-mono text-text-secondary uppercase">Tempo de Resposta</span>
                <span className="text-sm font-bold text-text-primary">
                  Em média 15 minutos (horário comercial).
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form (7 Columns) */}
        <div className="lg:col-span-7 bg-surface border border-grid-line p-6 md:p-8 relative">
          <div className="absolute top-0 right-0 p-2.5 font-mono text-[9px] text-text-secondary/40 pointer-events-none">
            FORM_SECURE // AES_256
          </div>

          {status === "success" ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-accent shadow-[0_0_12px_rgba(182,255,59,0.3)] animate-pulse" />
              <h3 className="font-display font-bold text-xl text-text-primary">
                Mensagem enviada com sucesso!
              </h3>
              <p className="text-xs md:text-sm text-text-secondary max-w-sm leading-relaxed">
                Recebemos seus dados corporativos. Um arquiteto operacional entrará em contato via WhatsApp ou e-mail nas próximas horas para o alinhamento de escopo.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white border border-accent hover:border-white transition-all duration-300 cursor-pointer"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === "error" && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex gap-2 items-center">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Por favor, preencha todos os campos obrigatórios (*) com dados válidos.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                    onChange={handleChange}
                    placeholder="Ex: Minha Empresa SA"
                    disabled={status === "loading"}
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
                    onChange={handleChange}
                    placeholder="Ex: (11) 99999-9999"
                    disabled={status === "loading"}
                    className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                  />
                </div>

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
                    className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all rounded-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="descricao" className="text-[10px] font-mono text-text-secondary uppercase">
                  Descreva o seu projeto ou necessidade *
                </label>
                <textarea
                  id="descricao"
                  name="descricao"
                  required
                  value={formState.descricao}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Ex: Preciso de uma landing page integrada ao meu CRM e disparos de WhatsApp..."
                  disabled={status === "loading"}
                  className="bg-surface/30 border border-grid-line focus:border-accent hover:border-text-secondary/30 px-3 py-2.5 text-xs md:text-sm text-text-primary focus:outline-none transition-all resize-none rounded-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 px-6 py-4 text-xs font-mono font-bold uppercase tracking-wider text-bg-primary bg-accent hover:bg-white disabled:bg-surface disabled:text-text-secondary transition-all duration-300 w-full sm:w-auto justify-center cursor-pointer"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Enviar Mensagem
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
