import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

export function Expertise() {
  return (
    <section
      id="servicos"
      className="scroll-mt-24 bg-omny-darker/60 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">
            Nossos <span className="text-gradient">Serviços</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Do site ao sistema completo: soluções modulares, escaláveis e sob
            medida para o seu negócio.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, icon: Icon, title, summary }) => (
            <li key={slug} className="tubular-card">
              <a
                href={`/servicos/${slug}`}
                className="tubular-card-inner group flex flex-col gap-4 p-6"
              >
                <div className="tubular-bg flex size-12 items-center justify-center rounded-2xl">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-white/65">
                  {summary}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-omny-green">
                  Saiba mais
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
