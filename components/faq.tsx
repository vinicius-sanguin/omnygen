import { ChevronDown } from "lucide-react";

export const faqItems = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "Depende do que será feito. Uma landing page e um sistema completo têm escopos bem diferentes. Depois de uma conversa, enviamos uma proposta com escopo, prazo e investimento, sem compromisso.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "O prazo também depende do escopo e vem descrito na proposta. Trabalhamos em etapas, com entregas parciais, para você acompanhar o andamento desde o início.",
  },
  {
    question: "Vocês publicam o aplicativo na Google Play e na App Store?",
    answer:
      "Sim. Cuidamos da preparação e do envio às lojas, além das atualizações de versão depois que o aplicativo estiver publicado.",
  },
  {
    question: "Já tenho um site ou sistema. Vocês podem melhorar o que existe?",
    answer:
      "Sim. Avaliamos o que você já tem e propomos melhorias, correções, novas funções ou integrações, sem precisar começar do zero quando não for necessário.",
  },
  {
    question: "Meu site vai aparecer no Google?",
    answer:
      "Entregamos o site com a estrutura técnica de SEO, sitemap e cadastro no Google Search Console. O posicionamento nas buscas depende também do conteúdo e da concorrência, e podemos acompanhar essa evolução com você.",
  },
  {
    question: "Vocês dão suporte depois da entrega?",
    answer:
      "Sim. Oferecemos acompanhamento com correções, atualizações de segurança e evolução do projeto com novas funcionalidades.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">
            Dúvidas <span className="text-gradient">frequentes</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 open:bg-white/[0.07]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-5 shrink-0 text-white/60 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 leading-relaxed text-white/65">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
