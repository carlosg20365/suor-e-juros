import { categories } from "@/lib/content";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Finanças pessoais + INSS/60+</p>
        <h1>{site.heroTitle}</h1>
        <p className="lede">{site.description}</p>
        <div className="actions">
          <a className="button" href="#guias">
            Ver os guias
          </a>
          <a className="button button-ghost" href={site.subscribe} target="_blank" rel="noopener noreferrer">
            Inscreva-se no canal
          </a>
        </div>
      </div>
      <aside className="hero-card" aria-label="O que este portal cobre">
        <p className="eyebrow">Na mesma bancada</p>
        <ol>
          {categories.map((category) => (
            <li key={category.id}>
              <strong>{category.label}</strong>
              <span>{category.description}</span>
            </li>
          ))}
        </ol>
      </aside>
    </section>
  );
}
