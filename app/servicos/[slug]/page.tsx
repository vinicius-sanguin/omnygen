import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { findService, services } from "@/lib/services";
import { whatsappLink } from "@/lib/whatsapp";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.seoDescription,
    alternates: { canonical: `/servicos/${service.slug}` },
    openGraph: {
      title: `${service.title} | OMNYGEN`,
      description: service.seoDescription,
      url: `/servicos/${service.slug}`,
      images: ["/logo.jpg"],
      siteName: "OMNYGEN",
      locale: "pt_BR",
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) {
    notFound();
  }

  const Icon = service.icon;
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 size-[500px] rounded-full bg-omny-blue opacity-15 blur-[120px]" />
        <div className="absolute -right-48 top-[50%] size-[600px] rounded-full bg-omny-green opacity-10 blur-[120px]" />
      </div>
      <SiteHeader />
      <main className="relative px-5 pb-24 pt-32 sm:px-6 md:pt-36">
        <article className="mx-auto max-w-4xl">
          <a
            href="/#servicos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Todos os serviços
          </a>

          <header className="mt-8 flex flex-col gap-6">
            <div className="tubular-bg flex size-16 items-center justify-center rounded-2xl">
              <Icon className="size-8" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              {service.title}
            </p>
            <h1 className="text-balance text-4xl font-black leading-tight tracking-tight md:text-6xl">
              {service.headline}
            </h1>
            <p className="max-w-3xl text-pretty text-lg leading-relaxed text-white/70 md:text-xl">
              {service.intro}
            </p>
          </header>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <section className="tubular-card">
              <div className="tubular-card-inner p-8">
                <h2 className="text-2xl font-bold">O que fazemos</h2>
                <ul className="mt-6 flex flex-col gap-4">
                  {service.deliverables.map((item) => (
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
            </section>

            <section className="tubular-card">
              <div className="tubular-card-inner p-8">
                <h2 className="text-2xl font-bold">Para quem é</h2>
                <ul className="mt-6 flex flex-col gap-4">
                  {service.idealFor.map((item) => (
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
            </section>
          </div>

          <section className="mt-16 flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-6 py-12 text-center">
            <h2 className="text-balance text-3xl font-black tracking-tight md:text-4xl">
              Vamos conversar sobre o seu projeto?
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-white/65">
              Conte o que você precisa. Respondemos pelo WhatsApp e montamos
              uma proposta com escopo, prazo e investimento.
            </p>
            <a
              href={whatsappLink(
                `Olá! Vim pelo site da OMNYGEN e quero falar sobre ${service.title}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="tubular-bg mt-8 inline-flex items-center gap-3 rounded-full px-8 py-4 font-bold"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Falar sobre {service.title}
            </a>
          </section>

          <nav aria-label="Outros serviços" className="mt-16">
            <h2 className="text-xl font-bold">Outros serviços</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/servicos/${item.slug}`}
                    className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
