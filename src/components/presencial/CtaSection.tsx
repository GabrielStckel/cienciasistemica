import { Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { track } from "@/lib/analytics";

const CtaSection = () => (
  <section className="gradient-hero pt-14 md:pt-28 pb-10 md:pb-12">
    <div className="container max-w-2xl text-center">
      <div className="label-section text-[11px] text-accent mb-3 md:mb-4">Vagas limitadas</div>
      <h2 className="font-display text-[26px] leading-[1.15] max-md:text-balance md:text-4xl md:leading-tight text-primary-foreground font-semibold mb-4 md:mb-5 tracking-tight">
        Comece a viver a Ciência Sistêmica em 2026
      </h2>
      <p className="text-primary-foreground/90 text-[15px] md:text-base font-body font-normal leading-[1.65] md:leading-relaxed max-w-lg mx-auto">
        A terapia não é o suficiente: é preciso aprender a viver. Garanta sua vaga com valor especial de pré-inscrição.
      </p>

      <div className="mt-7 md:mt-9 flex justify-center">
        <a
          href="#inscricao"
          data-analytics="apply"
          onClick={() => track("apply_click", { modality: "presencial", source: "cta_final" })}
          className="btn-primary w-full sm:w-auto group"
        >
          Fazer minha aplicação
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>

      <div className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-primary-foreground/15 flex flex-col items-center gap-2 md:gap-3">
        <div className="flex items-center gap-2">
          <p className="font-display text-sm font-medium text-primary-foreground tracking-wide">
            Jonas Peres
          </p>
          <a
            href="https://www.instagram.com/jonas_peress/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>
        </div>
        <p className="text-primary-foreground/50 text-xs font-body text-center" style={{ hyphens: "none" }}>
          © {new Date().getFullYear()} Jonas Peres · Formação em Ciência Sistêmica
        </p>
        <p className="text-primary-foreground/50 text-xs font-body text-center" style={{ hyphens: "none" }}>
          <Link to="/privacidade" className="hover:text-primary-foreground/80 transition-colors">Política de Privacidade</Link>
          {" · "}
          <Link to="/termos" className="hover:text-primary-foreground/80 transition-colors">Termos de Uso</Link>
        </p>
      </div>
    </div>
  </section>
);

export default CtaSection;