import { Check, ExternalLink } from "lucide-react";

const fatimHighlights = [
  "Aplicativo Android publicado na Google Play",
  "Versão web do mesmo aplicativo",
  "Painel administrativo para a equipe publicar conteúdos",
  "API que mantém aplicativo e site sincronizados",
  "Contas de usuário com controle de acesso",
  "Avisos automáticos na véspera e uma hora antes dos eventos",
];

const fatimStack = ["React Native", "Expo", "TypeScript", "Kotlin", "PHP", "MySQL"];

export function Portfolio() {
  return (
    <section
      id="projetos"
      className="scroll-mt-24 bg-omny-darker/60 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">
            Projetos <span className="text-gradient">entregues</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Tecnologia em uso real, todos os dias.
          </p>
        </div>

        <article className="tubular-card">
          <div className="tubular-card-inner grid gap-10 p-8 md:grid-cols-2 md:p-12">
            <div className="flex flex-col gap-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                Aplicativo, site, painel e automações
              </p>
              <h3 className="text-3xl font-black tracking-tight md:text-4xl">
                Anuário FaTIM
              </h3>
              <p className="leading-relaxed text-white/70">
                Aplicativo e site com calendário litúrgico, agenda pessoal,
                notas e conteúdos para a comunidade da FaTIM. Um único projeto
                que reúne aplicativo para celular, versão web, painel de
                gestão de conteúdos e rotinas automáticas no servidor.
              </p>
              <ul aria-label="Tecnologias" className="flex flex-wrap gap-2">
                {fatimStack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://fatim.org.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 font-semibold text-omny-green hover:underline"
              >
                Visitar fatim.org.br
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="flex flex-col gap-4 self-center">
              {fatimHighlights.map((item) => (
                <li key={item} className="flex gap-3 text-white/75">
                  <Check
                    className="mt-0.5 size-5 shrink-0 text-omny-green"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
