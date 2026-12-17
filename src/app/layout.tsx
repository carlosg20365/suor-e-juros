import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const ui = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ui",
});

export const viewport: Viewport = {
  themeColor: "#14532d",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Suor e Juros — Finanças pessoais, juros, cartão e INSS",
    template: "%s · Suor e Juros",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.youtube }],
  creator: site.name,
  publisher: site.name,
  category: "finance",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: "Suor e Juros — Finanças pessoais, juros, cartão e INSS",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Suor e Juros — Finanças pessoais, juros, cartão e INSS",
    description: site.description,
  },
  formatDetection: { telephone: false },
  verification: {
    google: "1mQF2ied3DgCg94YcFZXeEytQpUucjFu7Q06Ddr-pzw",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${ui.variable}`}>
      <body>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
