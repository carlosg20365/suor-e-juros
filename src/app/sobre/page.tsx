import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

const url = `${site.url}/sobre/`;

export const metadata: Metadata = {
  title: "Sobre o Suor e Juros",
  description:
    "O portal Suor e Juros explica finanças pessoais, juros, cartão, salário mínimo, aposentadoria e direitos do INSS em português claro, a partir do canal @suorejuros.",
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url,
    title: "Sobre o Suor e Juros",
    description:
      "Finanças pessoais e INSS no mesmo lugar: guias em português do canal @suorejuros.",
    siteName: site.name,
  },
};

export default function SobrePage() {
  return (
    <article className="page prose">
      <p className="eyebrow">O portal</p>
      <h1>Sobre o Suor e Juros</h1>
      <p>
        Suor e Juros é o canal {site.handle} e este portal. O assunto é finanças pessoais no Brasil:
        juros, cartão de crédito, dívidas, salário mínimo, 13º, rendimento e, no mesmo fôlego, INSS,
        aposentadoria e direitos de quem tem 60 anos ou mais.
      </p>
      <p>
        Os guias acompanham os vídeos do canal. Cada texto traz a conta, a regra e o lugar oficial
        para conferir — gov.br, Meu INSS ou Banco Central — porque número de benefício e taxa de banco
        não se resolvem por memória.
      </p>
      <p>
        A redação não vende crédito, não pede documento e não faz consultoria. Quando um valor ainda
        depende de decreto, de INPC de dezembro ou de portaria, o texto diz isso em vez de inventar a
        tabela.
      </p>
      <p>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer">
          Abrir o canal no YouTube
        </a>
        {" · "}
        <a href={site.subscribe} target="_blank" rel="noopener noreferrer">
          Inscreva-se
        </a>
        {" · "}
        <Link href="/">Voltar aos guias</Link>
      </p>
    </article>
  );
}
