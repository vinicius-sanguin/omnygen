// Endereço público do site, usado no sitemap, no robots.txt e nas tags canônicas.
// Para trocar (por exemplo, ao ligar um domínio próprio), defina
// NEXT_PUBLIC_SITE_URL nas variáveis de ambiente da Vercel.
const DEFAULT_SITE_URL = "https://omnygen-solutions.vercel.app";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  return DEFAULT_SITE_URL;
}

export const siteUrl = resolveSiteUrl();
