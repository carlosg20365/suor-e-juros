import type { Metadata } from "next";
import { site } from "@/lib/site";

const url = `${site.url}/privacidade/`;

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "O portal Suor e Juros é um site estático. Não há cadastro. Vídeos incorporados do YouTube são carregados do Google quando a página abre.",
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url,
    title: "Privacidade · Suor e Juros",
    description: "Site estático, sem cadastro, com vídeos do YouTube incorporados.",
    siteName: site.name,
  },
};

export default function PrivacidadePage() {
  return (
    <article className="page prose">
      <p className="eyebrow">O portal</p>
      <h1>Privacidade</h1>
      <p>
        Este endereço é um site estático. Não há conta, senha, newsletter própria nem formulário que
        guarde o seu nome. As páginas são arquivos publicados no GitHub Pages.
      </p>
      <p>
        Os guias incorporam o player do YouTube. Ao abrir a página, o navegador pode receber conteúdo
        e cookies do Google, dono do YouTube, conforme a política do próprio Google. O botão de
        inscrição leva ao canal {site.handle}, fora deste site.
      </p>
      <p>
        Links para gov.br, Meu INSS, Banco Central, Receita Federal e Planalto seguem a política de
        cada órgão. Não enviamos os dados que você digita nesses sites.
      </p>
      <p>
        Dúvida sobre um vídeo ou correção de um guia: fale pelo canal no YouTube, em{" "}
        <a href={site.youtube} target="_blank" rel="noopener noreferrer">
          {site.youtube}
        </a>
        .
      </p>
    </article>
  );
}
