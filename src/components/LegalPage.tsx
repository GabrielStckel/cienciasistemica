import { Fragment, useEffect, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ATUALIZADO_EM, EMPRESA, type Secao } from "@/content/legal";

type Props = { titulo: string; secoes: Secao[] };

/** Troca o e-mail de contato, onde aparecer no texto, por um link mailto. */
const comEmail = (texto: string): ReactNode => {
  const partes = texto.split(EMPRESA.email);
  return partes.map((parte, i) => (
    <Fragment key={i}>
      {parte}
      {i < partes.length - 1 && (
        <a href={`mailto:${EMPRESA.email}`} className="text-accent underline underline-offset-2 hover:opacity-80">
          {EMPRESA.email}
        </a>
      )}
    </Fragment>
  ));
};

const LegalPage = ({ titulo, secoes }: Props) => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const originalTitle = document.title;
    document.title = `${titulo} · Formação em Ciência Sistêmica`;
    return () => {
      document.title = originalTitle;
    };
  }, [titulo]);

  const voltar = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <div className="container max-w-2xl px-4 py-10 md:py-16">
        <button
          type="button"
          onClick={voltar}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Voltar
        </button>

        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-8">{titulo}</h1>
        <p className="mt-3 text-sm text-muted-foreground text-left">Última atualização: {ATUALIZADO_EM}</p>

        <div className="mt-10 space-y-9">
          {secoes.map((s) => (
            <section key={s.titulo}>
              <h2 className="font-display text-xl font-semibold mb-3">{s.titulo}</h2>
              {s.paragrafos?.map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-foreground/90 text-left mb-3">
                  {comEmail(p)}
                </p>
              ))}
              {s.itens && (
                <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-foreground/90">
                  {s.itens.map((it, i) => (
                    <li key={i}>{comEmail(it)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-16 pt-6 border-t border-border text-xs text-muted-foreground flex flex-col items-center gap-2 text-center">
          <span>© {new Date().getFullYear()} Jonas Peres · Formação em Ciência Sistêmica</span>
          <span>
            <Link to="/privacidade" className="hover:text-foreground transition-colors">Política de Privacidade</Link>
            {" · "}
            <Link to="/termos" className="hover:text-foreground transition-colors">Termos de Uso</Link>
          </span>
        </footer>
      </div>
    </div>
  );
};

export default LegalPage;
