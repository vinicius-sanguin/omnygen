# OMNYGEN

Site institucional da OMNYGEN, publicado em https://omnygen-solutions.vercel.app. Apresenta os serviços de sites, aplicativos, sistemas sob medida, integrações, automações, UX/UI, SEO e suporte, com uma página por serviço, o processo de trabalho, projetos entregues, dúvidas frequentes e contato direto pelo WhatsApp.

## Tecnologias

- Next.js 16.4.3 e React 19
- TypeScript
- Tailwind CSS 4
- Vercel Analytics

## Desenvolvimento local

Use Node.js compatível com Next.js 16 e o gerenciador indicado em `package.json`: pnpm 12.3.4.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra `http://localhost:3000` no navegador.

Para verificar os tipos e gerar a versão de produção:

```sh
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## Estrutura

- `app/page.tsx`: composição da página inicial e dados estruturados (schema.org) da empresa e das dúvidas.
- `app/servicos/[slug]/page.tsx`: página de cada serviço, gerada a partir de `lib/services.ts`.
- `app/layout.tsx`: metadados, fonte e layout global.
- `app/robots.ts` e `app/sitemap.ts`: `robots.txt` e `sitemap.xml` para o Google.
- `app/globals.css`: estilos e identidade visual.
- `components/`: cabeçalho, apresentação, serviços, processo, projetos, dúvidas, contato e rodapé.
- `lib/services.ts`: textos e ícones dos serviços. Para incluir um serviço, acrescente um item aqui; a grade, a página, o rodapé e o sitemap se atualizam sozinhos.
- `lib/site.ts`: endereço oficial do site, usado no sitemap e nos endereços canônicos.
- `lib/whatsapp.ts`: número usado pelos links de atendimento.
- `public/`: logotipo, imagens e o arquivo de verificação do Google Search Console.

## Google Search Console

A propriedade `https://omnygen-solutions.vercel.app/` é verificada pelo arquivo `public/googleef0a0fbb5838d8de.html`. Não remova esse arquivo, senão a verificação cai. Para usar outro domínio, defina `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente da Vercel.

## Publicação

O site está no projeto `omnygen-developer` da Vercel e é publicado com `vercel deploy --prod` a partir da pasta do projeto. Para publicar a partir deste repositório, importe-o na Vercel e selecione o preset Next.js. Os comandos de instalação e build são definidos pelo gerenciador e pelos scripts de `package.json`.

Arquivos de ambiente, credenciais, dependências instaladas e o diretório `.next` não devem ser versionados.
