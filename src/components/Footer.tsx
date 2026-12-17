import Link from "next/link";
import { articles, getCategory } from "@/lib/content";
import { articlePath, disclaimer, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">Suor e Juros</p>
          <p>
            Portal de finanças pessoais, juros, cartão, salário e direitos do INSS — no mesmo português do canal{" "}
            {site.handle}.
          </p>
          <p>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer">
              youtube.com/{site.handle}
            </a>
          </p>
        </div>
        <div>
          <p className="footer-label">Guias</p>
          <ul>
            {articles.map((article) => (
              <li key={article.slug}>
                <Link href={articlePath(article.slug)}>{article.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Editorias</p>
          <ul>
            {["dividas-juros", "salario-bolso", "inss-calendario", "direitos-60", "aposentadoria"].map((id) => {
              const category = getCategory(id as (typeof articles)[number]["category"]);
              return (
                <li key={category.id}>
                  <Link href={`/?categoria=${category.id}`}>{category.label}</Link>
                </li>
              );
            })}
          </ul>
          <p className="footer-label">O portal</p>
          <ul>
            <li>
              <Link href="/sobre/">Sobre</Link>
            </li>
            <li>
              <Link href="/privacidade/">Privacidade</Link>
            </li>
            <li>
              <a href={site.subscribe} target="_blank" rel="noopener noreferrer">
                Inscrever-se no canal
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="disclaimer">{disclaimer}</p>
      <p className="colophon">© 2026 Suor e Juros · Feito para ler no celular · pt-BR</p>
    </footer>
  );
}
