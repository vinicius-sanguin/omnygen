import { ContactCta } from "@/components/contact-cta";
import { Expertise } from "@/components/expertise";
import { Faq, faqItems } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { services } from "@/lib/services";
import { siteUrl } from "@/lib/site";

// Dados estruturados para o Google entender a empresa, os serviços e as dúvidas.
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "OMNYGEN",
    url: siteUrl,
    logo: `${siteUrl}/logo.jpg`,
    image: `${siteUrl}/logo.jpg`,
    description:
      "Desenvolvimento de sites, aplicativos, sistemas sob medida, integrações e automações.",
    telephone: "+55 11 97646-8487",
    areaServed: { "@type": "Country", name: "Brasil" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.seoDescription,
          url: `${siteUrl}/servicos/${service.slug}`,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 size-[500px] rounded-full bg-omny-blue opacity-15 blur-[120px]" />
        <div className="absolute -right-48 top-[30%] size-[600px] rounded-full bg-omny-green opacity-15 blur-[120px]" />
        <div className="absolute -left-48 top-[65%] size-[500px] rounded-full bg-omny-blue opacity-10 blur-[120px]" />
      </div>
      <SiteHeader />
      <main className="relative">
        <Hero />
        <Expertise />
        <Process />
        <Portfolio />
        <Faq />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
