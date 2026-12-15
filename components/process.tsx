const steps = [
  {
    title: "Conversa",
    description:
      "Entendemos o seu negócio, o problema a resolver e o resultado que você espera.",
  },
  {
    title: "Proposta",
    description:
      "Você recebe o escopo do projeto, as etapas, o prazo e o investimento por escrito.",
  },
  {
    title: "Design",
    description:
      "Desenhamos as telas e a navegação para você aprovar antes de começarmos a programar.",
  },
  {
    title: "Desenvolvimento",
    description:
      "Construímos em etapas, com entregas parciais para você acompanhar e testar o andamento.",
  },
  {
    title: "Publicação",
    description:
      "Colocamos no ar: site publicado, aplicativo nas lojas e cadastro no Google.",
  },
  {
    title: "Suporte",
    description:
      "Seguimos com correções, atualizações e novas funções conforme o projeto cresce.",
  },
];

export function Process() {
  return (
    <section id="processo" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">
            Como <span className="text-gradient">trabalhamos</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Um processo claro, do primeiro contato ao suporte depois da entrega.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-5 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <span className="tubular-bg flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-black">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
