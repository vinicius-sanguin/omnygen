import {
  Globe,
  LayoutDashboard,
  PenTool,
  Plug,
  Search,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  headline: string;
  intro: string;
  deliverables: string[];
  idealFor: string[];
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "sites",
    icon: Globe,
    title: "Sites e Landing Pages",
    summary:
      "Sites institucionais, landing pages e lojas virtuais rápidos, responsivos e preparados para aparecer no Google.",
    headline: "Sites que apresentam bem o seu negócio e trazem contatos",
    intro:
      "Desenvolvemos sites com código próprio, pensados para carregar rápido no celular, explicar com clareza o que você oferece e levar o visitante até o contato.",
    deliverables: [
      "Sites institucionais e páginas de serviços",
      "Landing pages para campanhas e lançamentos",
      "Lojas virtuais e catálogos de produtos",
      "Blog e área de conteúdos editável",
      "Integração com WhatsApp, formulários e e-mail",
      "Estrutura técnica pronta para o Google (SEO)",
    ],
    idealFor: [
      "Empresas que ainda não têm site ou têm um site desatualizado",
      "Profissionais que querem receber contatos pela internet",
      "Campanhas que precisam de uma página de conversão",
    ],
    seoDescription:
      "Criação de sites institucionais, landing pages e lojas virtuais rápidos, responsivos e otimizados para o Google.",
  },
  {
    slug: "aplicativos",
    icon: Smartphone,
    title: "Aplicativos Android e iOS",
    summary:
      "Aplicativos para celular do planejamento à publicação nas lojas, com notificações e conta de usuário.",
    headline: "Aplicativos para celular, da ideia à publicação nas lojas",
    intro:
      "Criamos aplicativos para Android e iOS com uma base de código moderna, conectados ao seu sistema e prontos para crescer. Cuidamos também da publicação e das atualizações.",
    deliverables: [
      "Aplicativos Android e iOS",
      "Cadastro, login e conta do usuário",
      "Notificações e lembretes no celular",
      "Sincronização com site e servidor",
      "Versão web do mesmo aplicativo quando fizer sentido",
      "Publicação na Google Play e na App Store",
    ],
    idealFor: [
      "Negócios que querem estar no celular do cliente",
      "Comunidades, igrejas e instituições com conteúdo recorrente",
      "Empresas que precisam de um app para equipe interna",
    ],
    seoDescription:
      "Desenvolvimento de aplicativos Android e iOS com notificações, login e publicação na Google Play e na App Store.",
  },
  {
    slug: "sistemas",
    icon: LayoutDashboard,
    title: "Sistemas e Painéis sob Medida",
    summary:
      "Painéis administrativos, áreas do cliente e sistemas internos feitos para o jeito que a sua empresa trabalha.",
    headline: "Sistemas web feitos para o jeito que a sua empresa trabalha",
    intro:
      "Quando planilhas e ferramentas prontas já não dão conta, desenvolvemos o sistema que organiza os seus dados, a sua equipe e os seus clientes em um só lugar.",
    deliverables: [
      "Painéis administrativos para gerenciar conteúdos e cadastros",
      "Área do cliente e área de membros",
      "Controle de usuários, permissões e acessos",
      "Relatórios e indicadores",
      "Banco de dados estruturado e seguro",
      "Sistemas internos para processos da empresa",
    ],
    idealFor: [
      "Empresas que controlam tudo em planilhas",
      "Negócios com processos próprios que nenhum sistema pronto atende",
      "Equipes que precisam publicar e gerenciar conteúdo sem depender de programador",
    ],
    seoDescription:
      "Desenvolvimento de sistemas web sob medida, painéis administrativos, áreas do cliente e controle de acessos.",
  },
  {
    slug: "integracoes",
    icon: Plug,
    title: "APIs e Integrações",
    summary:
      "Conectamos sites, aplicativos e sistemas entre si e com serviços externos, para os dados circularem sem retrabalho.",
    headline: "Seus sistemas conversando entre si, sem digitação repetida",
    intro:
      "Criamos APIs e integrações que ligam o seu site, o seu aplicativo e os serviços que você já usa, para que a informação entre uma vez e apareça onde precisa.",
    deliverables: [
      "Criação de APIs para aplicativos e sistemas",
      "Sincronização entre aplicativo, site e servidor",
      "Integração com meios de pagamento, e-mail e outros serviços",
      "Importação e exportação de dados",
      "Conexão com sistemas que a empresa já utiliza",
    ],
    idealFor: [
      "Empresas que copiam dados de um sistema para outro à mão",
      "Projetos que precisam de aplicativo e site usando a mesma base",
      "Negócios que querem integrar ferramentas que já usam",
    ],
    seoDescription:
      "Desenvolvimento de APIs e integrações entre sites, aplicativos, sistemas e serviços externos.",
  },
  {
    slug: "automacoes",
    icon: Workflow,
    title: "Automações",
    summary:
      "Rotinas automáticas, avisos agendados e geração de documentos para a sua equipe parar de repetir tarefas.",
    headline: "Automações que tiram o trabalho repetitivo da sua equipe",
    intro:
      "Identificamos as tarefas que se repetem no seu dia a dia e criamos rotinas que fazem esse trabalho sozinhas, no horário certo e sem esquecimento.",
    deliverables: [
      "Rotinas agendadas que rodam sozinhas no servidor",
      "Avisos e notificações automáticas para clientes e equipe",
      "Geração automática de documentos e PDFs",
      "Envio automático de e-mails",
      "Processamento de dados em lote",
    ],
    idealFor: [
      "Equipes que perdem tempo com tarefas manuais repetidas",
      "Negócios que precisam lembrar clientes de prazos e compromissos",
      "Empresas que montam relatórios e documentos à mão",
    ],
    seoDescription:
      "Automação de processos com rotinas agendadas, notificações automáticas e geração de documentos.",
  },
  {
    slug: "design",
    icon: PenTool,
    title: "UX / UI Design",
    summary:
      "Interfaces claras e bonitas, desenhadas para o usuário encontrar o que precisa sem esforço.",
    headline: "Interfaces claras, bonitas e fáceis de usar",
    intro:
      "Antes de programar, desenhamos as telas e a navegação. Assim você vê como o projeto vai ficar e o usuário final encontra o que precisa sem esforço.",
    deliverables: [
      "Protótipos navegáveis das telas",
      "Identidade visual aplicada a sites e aplicativos",
      "Modo claro e modo escuro",
      "Layouts responsivos para celular, tablet e computador",
      "Revisão de usabilidade de sites e apps existentes",
    ],
    idealFor: [
      "Projetos novos que precisam ser validados antes do código",
      "Sites e apps que funcionam, mas são confusos para o usuário",
    ],
    seoDescription:
      "Design de interfaces (UX/UI) para sites e aplicativos, com protótipos, layouts responsivos e modo escuro.",
  },
  {
    slug: "seo",
    icon: Search,
    title: "SEO e Presença no Google",
    summary:
      "Preparamos o seu site para ser encontrado: estrutura técnica, sitemap, Search Console e velocidade.",
    headline: "Seu site preparado para ser encontrado no Google",
    intro:
      "Não basta o site existir: ele precisa ser lido e entendido pelo Google. Cuidamos da parte técnica para que o seu negócio tenha chance de aparecer nas buscas.",
    deliverables: [
      "Estrutura técnica de SEO (títulos, descrições, endereços canônicos)",
      "Sitemap e robots.txt",
      "Cadastro e verificação no Google Search Console",
      "Páginas por serviço para ampliar as buscas atendidas",
      "Otimização de velocidade e de uso no celular",
    ],
    idealFor: [
      "Sites que não aparecem no Google",
      "Empresas que dependem de clientes da internet",
    ],
    seoDescription:
      "SEO técnico, sitemap, Google Search Console e otimização de velocidade para o seu site aparecer no Google.",
  },
  {
    slug: "manutencao",
    icon: Wrench,
    title: "Publicação, Hospedagem e Suporte",
    summary:
      "Colocamos o projeto no ar e continuamos ao seu lado com atualizações, correções e novas funções.",
    headline: "Projeto no ar e acompanhado depois da entrega",
    intro:
      "Cuidamos de domínio, hospedagem e publicação, e seguimos acompanhando o projeto com atualizações de segurança, correções e novas funcionalidades.",
    deliverables: [
      "Configuração de domínio e hospedagem",
      "Publicação de sites e envio de apps às lojas",
      "Atualizações de versão e de segurança",
      "Correções e pequenas melhorias contínuas",
      "Evolução do projeto com novas funcionalidades",
    ],
    idealFor: [
      "Quem não quer se preocupar com a parte técnica",
      "Projetos já existentes que estão sem manutenção",
    ],
    seoDescription:
      "Publicação, hospedagem, manutenção e suporte contínuo para sites, aplicativos e sistemas.",
  },
];

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
