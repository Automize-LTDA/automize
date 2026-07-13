import React from "react";
import { Calendar, FileText, ArrowUpRight } from "lucide-react";

interface ProjectCard {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  metrics: string;
  icon: React.ComponentType<any>;
  image: string;
  link?: string;
  exclusive?: boolean;
}

export const Portfolio: React.FC = () => {
  const projects: ProjectCard[] = [
    {
      title: "Do Mestre - Controle de Avarias",
      category: "Sistemas & Operações",
      description: "É um sistema web de gestão desenvolvido para facilitar o controle de usuários, visitas técnicas, avarias e relatórios da empresa. A plataforma oferece acesso seguro, organização das informações e geração de documentos, tornando os processos internos mais rápidos, padronizados e eficientes.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "IndexedDB"],
      metrics: "100% digital: substituição de registros manuais por relatórios digitais.",
      icon: FileText,
      image: "/project-domestre.png",
      exclusive: true,
    },
    {
      title: "Alma Shop",
      category: "E-commerce",
      description: "É uma loja virtual de streetwear criada com identidade urbana, visual marcante e experiência de compra moderna. O projeto apresenta um catálogo organizado, navegação responsiva e elementos interativos que destacam a autenticidade, atitude e exclusividade da marca.",
      technologies: ["React", "TypeScript", "Google Calendar API", "Gateway Asaas"],
      metrics: "Jornada completa de compra",
      icon: Calendar,
      image: "/alma.jpeg",
      link: "https://almashop-psi.vercel.app/",
    },
  ];

  return (
    <section id="portfolio" className="relative py-12 md:py-16 overflow-hidden z-10 border-b border-grid-line bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-8 md:mb-12 max-w-xl text-left">
          <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-4">
            // PROJETOS DESENVOLVIDOS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            Projetos reais sob medida.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            Uma seleção de sistemas, portais e automações criadas especificamente para resolver problemas operacionais e acelerar vendas.
          </p>
        </div>

        {/* 2x2 Grid of developed projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            const isExclusive = project.exclusive;
            return (
              <div
                key={idx}
                className={`bg-bg-primary border p-6 flex flex-col justify-between items-start text-left min-h-[410px] relative group transition-all duration-300 ${
                  isExclusive 
                    ? "border-accent/40 shadow-[0_0_20px_rgba(182,255,59,0.05)] hover:border-accent" 
                    : "border-grid-line hover:border-accent"
                }`}
              >

                <div className="space-y-4 w-full">
                  {/* Category & Icon */}
                  <div className="flex items-center justify-between w-full flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-surface border border-grid-line flex items-center justify-center text-accent">
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <span className="text-[10px] font-mono text-tech-blue uppercase tracking-widest">
                        {project.category}
                      </span>
                    </div>
                    {isExclusive && (
                      <span className="text-[9px] font-mono font-bold text-bg-primary bg-accent px-2.5 py-0.5 border border-accent tracking-widest whitespace-nowrap shrink-0">
                        SISTEMA EXCLUSIVO
                      </span>
                    )}
                  </div>

                  {/* Project Image Banner with hover zoom & link overlay */}
                  {isExclusive ? (
                    <div className="relative block w-full aspect-video border border-grid-line overflow-hidden group/img">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-bg-primary/75 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                        <span className="border border-accent/30 text-accent font-mono text-[9px] font-bold uppercase tracking-wider px-3.5 py-2 flex items-center gap-1.5 shadow-xl bg-bg-primary/95">
                          SISTEMA PRIVADO
                        </span>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block w-full aspect-video border border-grid-line overflow-hidden group/img focus:outline-none focus:ring-1 focus:ring-accent"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-bg-primary/50 group-hover/img:bg-bg-primary/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover/img:opacity-100">
                        <span className="bg-accent text-bg-primary font-mono text-[9px] font-bold uppercase tracking-wider px-3.5 py-2 flex items-center gap-1.5 shadow-xl transition-all duration-200">
                          Acessar site
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </a>
                  )}

                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-display font-bold text-xl text-text-primary group-hover:text-accent transition-colors duration-200">
                      {isExclusive ? (
                        <span>{project.title}</span>
                      ) : (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus:outline-none hover:underline decoration-accent/30"
                        >
                          {project.title}
                        </a>
                      )}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed mt-2 font-sans">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom specs, metrics, and Action link */}
                <div className="border-t border-grid-line w-full pt-4 mt-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-mono text-accent uppercase tracking-widest block mb-1">
                      Métrica de Sucesso:
                    </span>
                    <span className="text-xs font-mono font-medium text-text-primary">
                      {project.metrics}
                    </span>
                  </div>
                  
                  {isExclusive ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-text-secondary/50 uppercase tracking-widest cursor-default">
                      Acesso Restrito
                    </span>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent hover:text-white transition-colors uppercase tracking-wider focus:outline-none"
                    >
                      Acessar site
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
