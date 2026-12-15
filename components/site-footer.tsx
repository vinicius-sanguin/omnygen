import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { services } from "@/lib/services";
import { whatsappLink } from "@/lib/whatsapp";

const sections = [
  { href: "/#processo", label: "Como trabalhamos" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#duvidas", label: "Dúvidas frequentes" },
  { href: "/#contato", label: "Contato" },
];

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-white/5 bg-omny-darker px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 text-sm md:grid-cols-[1.2fr_2fr_1fr]">
          <div className="flex flex-col gap-4">
            <a href="/#inicio" className="logo-lift flex w-fit items-center gap-4">
              <Image
                src="/logo.jpg"
                alt="OMNYGEN Logo"
                width={40}
                height={40}
                className="size-10 rounded-full"
              />
              <span className="text-xl font-black tracking-tight text-white">
                OMNY<span className="text-gradient">GEN</span>
              </span>
            </a>
            <p className="max-w-xs leading-relaxed text-white/50">
              Sites, aplicativos, sistemas e automações sob medida.
            </p>
            <a
              href={whatsappLink(
                "Olá! Vim pelo site da OMNYGEN e quero falar sobre meu projeto.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 transition-colors hover:text-white"
            >
              WhatsApp: (11) 97646-8487
            </a>
          </div>

          <nav aria-label="Serviços">
            <h2 className="mb-4 font-bold text-white">Serviços</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/servicos/${service.slug}`}
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Navegação">
            <h2 className="mb-4 font-bold text-white">OMNYGEN</h2>
            <ul className="grid gap-2">
              {sections.map((section) => (
                <li key={section.href}>
                  <a
                    href={section.href}
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mx-auto mt-12 max-w-6xl border-t border-white/5 pt-6 text-center font-semibold text-white/40">
          {"© "}
          {new Date().getFullYear()} OMNYGEN. Excelência em Código. Todos os
          direitos reservados.
        </p>
      </footer>

      <a
        href={whatsappLink(
          "Olá! Vim pelo site da OMNYGEN e quero falar sobre meu projeto.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="tubular-bg floating fixed bottom-6 right-6 z-50 flex size-16 items-center justify-center rounded-full"
      >
        <MessageCircle className="size-8" aria-hidden="true" />
      </a>
    </>
  );
}
