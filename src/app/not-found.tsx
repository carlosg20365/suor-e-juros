import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: true, follow: true },
};

export default function NotFound() {
  return (
    <article className="page">
      <p className="eyebrow">404</p>
      <h1>Esse caminho não está no caderno.</h1>
      <p>O guia pode ter mudado de endereço. Os sete textos continuam na página inicial.</p>
      <p>
        <Link className="button" href="/">
          Voltar ao início
        </Link>
      </p>
    </article>
  );
}
