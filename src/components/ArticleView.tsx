import Link from "next/link";
import { getCategory, getFaq, readingMinutes, relatedArticles } from "@/lib/content";
import { articlePath, disclaimer, formatLongDate, site, youtubeWatch } from "@/lib/site";
import type { Article, Block } from "@/lib/types";
import { RichText } from "./RichText";
import { SubscribeBand } from "./SubscribeBand";
import { YouTubeEmbed } from "./YouTubeEmbed";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <figure className="table-block">
          <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) => (
                    <td key={`${cell}-${index}`}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case "callout":
      return (
        <aside className="callout">
          <h2>{block.title}</h2>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case "takeaways":
      return (
        <aside className="takeaways" id="na-ponta-do-lapis">
          <h2>Na ponta do lápis</h2>
          <ul>
            {block.items.map((item) => (
              <li key={item}>
                <RichText text={item} />
              </li>
            ))}
          </ul>
        </aside>
      );
    case "faq":
      return (
        <section className="faq" id="perguntas-frequentes" aria-labelledby="faq-title">
          <h2 id="faq-title">Perguntas frequentes</h2>
          <div>
            {block.items.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>
                  <RichText text={item.answer} />
                </p>
              </article>
            ))}
          </div>
        </section>
      );
    default:
      return null;
  }
}

export function ArticleView({ article }: { article: Article }) {
  const category = getCategory(article.category);
  const minutes = readingMinutes(article);
  const related = relatedArticles(article.slug);
  const headings = article.blocks.filter((block) => block.type === "h2");
  const lead = article.blocks[0];
  const rest = article.blocks.slice(1);
  const toc = [
    { id: "na-ponta-do-lapis", text: "Na ponta do lápis" },
    ...headings.map((heading) =>
      heading.type === "h2" ? { id: heading.id, text: heading.text } : { id: "", text: "" },
    ),
    ...(getFaq(article).length ? [{ id: "perguntas-frequentes", text: "Perguntas frequentes" }] : []),
    { id: "fontes", text: "Fontes" },
  ];

  return (
    <article className="guide">
      <nav className="breadcrumb" aria-label="Trilha">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/?categoria=${category.id}`}>{category.label}</Link>
      </nav>
      <header className="guide-header">
        <p className="pill">{category.label}</p>
        <h1>{article.title}</h1>
        <p className="dek">{article.description}</p>
        <p className="byline">
          Redação {site.name} · {formatLongDate(article.publishedAt)} · Leitura de {minutes} min
        </p>
      </header>

      {lead?.type === "p" ? <BlockView block={lead} /> : null}

      <YouTubeEmbed videoId={article.videoId} title={article.title} />

      <details className="toc">
        <summary>Neste guia</summary>
        <ol>
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>

      <div className="prose">{(lead?.type === "p" ? rest : article.blocks).map((block, index) => (
        <BlockView key={`${block.type}-${index}`} block={block} />
      ))}</div>

      <section className="sources" id="fontes">
        <h2>Fontes para conferir</h2>
        <ul>
          {article.sources.map((source) =>
            source.href.startsWith("/") ? (
              <li key={source.href}>
                <Link href={source.href}>{source.label}</Link>
              </li>
            ) : (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ),
          )}
        </ul>
        <p className="disclaimer">{disclaimer}</p>
      </section>

      <SubscribeBand
        videoUrl={youtubeWatch(article.videoId)}
        title="Viu a conta. Agora assista o raciocínio."
        text="O vídeo deste guia está no canal Suor e Juros. Inscreva-se para receber a próxima explicação."
      />

      <section className="related" aria-labelledby="related-title">
        <h2 id="related-title">Continue a conta</h2>
        <div className="card-grid">
          {related.map((item) => (
            <Link key={item.slug} href={articlePath(item.slug)} className="guide-card">
              <span className="pill">{getCategory(item.category).label}</span>
              <h3>{item.title}</h3>
              <span className="more">Ler o guia</span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
