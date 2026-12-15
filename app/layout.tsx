import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  // Código da tag HTML do Google Search Console, definido na Vercel.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  title: {
    default: "OMNYGEN | Sites, Aplicativos, Sistemas e Automações sob Medida",
    template: "%s | OMNYGEN",
  },
  description:
    "A OMNYGEN desenvolve sites, aplicativos Android e iOS, sistemas sob medida, integrações e automações, da ideia à publicação e ao suporte.",
  keywords: [
    "desenvolvimento de sites",
    "criação de aplicativos",
    "aplicativo Android",
    "aplicativo iOS",
    "sistema sob medida",
    "painel administrativo",
    "integração de sistemas",
    "API",
    "automação de processos",
    "landing page",
    "SEO",
    "UI/UX",
    "OMNYGEN",
  ],
  authors: [{ name: "OMNYGEN" }],
  robots: { index: true, follow: true },
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
  openGraph: {
    title: "OMNYGEN | Sites, Aplicativos, Sistemas e Automações sob Medida",
    description:
      "Sites, aplicativos, sistemas sob medida, integrações e automações, da ideia à publicação e ao suporte.",
    images: ["/logo.jpg"],
    url: "/",
    siteName: "OMNYGEN",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0B1120",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} bg-omny-dark`}>
      <body className="relative overflow-x-hidden bg-omny-dark font-sans text-white antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
