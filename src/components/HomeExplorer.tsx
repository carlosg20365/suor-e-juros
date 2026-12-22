"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { articlePath } from "@/lib/site";

export type ExplorerCard = {
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  readingMinutes: number;
  publishedLabel: string;
  searchText: string;
};

export type ExplorerCategory = {
  id: string;
  label: string;
};

export function HomeExplorer({
  articles,
  categories,
}: {
  articles: ExplorerCard[];
  categories: ExplorerCategory[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todos");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q") ?? "";
    const initialCategory = params.get("categoria") ?? "todos";
    setQuery(initialQuery);
    setCategory(categories.some((item) => item.id === initialCategory) ? initialCategory : "todos");
    setReady(true);
  }, [categories]);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (category !== "todos") params.set("categoria", category);
    const qs = params.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", next);
  }, [ready, query, category]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("pt-BR");
    return articles.filter((article) => {
      if (category !== "todos" && article.category !== category) return false;
      if (!needle) return true;
      const haystack = article.searchText.toLocaleLowerCase("pt-BR");
      return haystack.includes(needle);
    });
  }, [articles, category, query]);

  const countLabel = filtered.length === 1 ? "1 guia" : `${filtered.length} guias`;

  return (
    <section className="explorer" id="guias" aria-labelledby="guias-title">
      <div className="section-head">
        <p className="eyebrow">Guias longos</p>
        <h2 id="guias-title">Catorze contas para fazer com calma</h2>
        <p>
          Salário mínimo 2027 na conta do INSS, do BPC e do MEI, isenção do IR até R$ 5 mil, Mega da Virada, prazo
          do INSS, contas de janeiro, pagamento de dezembro, dívida de cartão, salário mínimo, calendário do INSS,
          pensão por morte, direitos de quem tem 60 anos ou mais e a escala 5x2. A busca e o filtro acontecem aqui
          no seu celular — a página já veio pronta.
        </p>
      </div>

      <div className="explorer-tools">
        <label className="search">
          <span>Buscar nos guias</span>
          <input
            type="search"
            value={query}
            placeholder="Cartão, INSS, pensão, salário"
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
        </label>
        <div className="filters" role="group" aria-label="Filtrar por editoria">
          <button
            type="button"
            className="chip"
            aria-pressed={category === "todos"}
            onClick={() => setCategory("todos")}
          >
            Todos
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        {countLabel}
      </p>

      {filtered.length === 0 ? (
        <div className="empty">
          <p>Nenhum guia com esse filtro.</p>
          <button
            type="button"
            className="button button-ghost"
            onClick={() => {
              setQuery("");
              setCategory("todos");
            }}
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {filtered.map((article) => (
            <Link key={article.slug} href={articlePath(article.slug)} className="guide-card">
              <span className="pill">{article.categoryLabel}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className="card-meta">
                Leitura de {article.readingMinutes} min · {article.publishedLabel}
              </span>
              <span className="more">Ler o guia</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
