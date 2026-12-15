import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const highlights = [
  "Sites",
  "Aplicativos",
  "Sistemas",
  "Integrações",
  "Automações",
  "SEO",
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-svh scroll-mt-24 flex-col justify-center px-5 pb-20 pt-32 sm:px-6 md:pt-36"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-4xl flex-col items-center text-center">
        <span className="mb-6 max-w-full rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/70 sm:text-xs">
          Soluções digitais sob medida
        </span>
        <h1 className="w-full text-balance break-words text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-7xl">
          Tecnologia <span className="text-gradient">completa</span> para o seu{" "}
          <span className="text-gradient">negócio</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70 md:text-xl">
          Da ideia à publicação, a OMNYGEN desenvolve sites, aplicativos,
          sistemas e automações com código próprio, e continua ao seu lado
          depois da entrega.
        </p>
        <ul
          aria-label="O que fazemos"
          className="mt-8 flex max-w-2xl flex-wrap justify-center gap-2"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/75 sm:text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={whatsappLink(
              "Olá! Gostaria de falar sobre um projeto com a OMNYGEN.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="tubular-bg inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-bold"
          >
            Iniciar Projeto
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-semibold text-white/90 transition-colors hover:bg-white/5"
          >
            Ver Serviços
          </a>
        </div>
      </div>
    </section>
  );
}
