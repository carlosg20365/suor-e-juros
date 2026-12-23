import type { Article, Block, Category, CategoryId, FaqItem } from "./types";
import { calendarioInss } from "./articles/calendario-inss";
import { chequeRotativo } from "./articles/cheque-rotativo";
import { contasJaneiro } from "./articles/contas-janeiro";
import { descontos60 } from "./articles/descontos-60";
import { escala5x2 } from "./articles/escala-5x2";
import { farmaciaPopular } from "./articles/farmacia-popular";
import { isencaoIr } from "./articles/isencao-ir";
import { megaDaVirada } from "./articles/mega-da-virada";
import { pagamentoDezembro } from "./articles/pagamento-dezembro";
import { pagamentoMinimo } from "./articles/pagamento-minimo";
import { pensaoPorMorte } from "./articles/pensao-por-morte";
import { prazoInss } from "./articles/prazo-inss";
import { salarioMinimo } from "./articles/salario-minimo";
import { tetoJuros } from "./articles/teto-juros";

export const categories: Category[] = [
  {
    id: "dividas-juros",
    label: "Dívidas e Juros",
    description: "Cartão, rotativo, cheque especial e o custo real da dívida.",
  },
  {
    id: "salario-bolso",
    label: "Salário e Bolso",
    description: "Salário mínimo, 13º e o que muda no contracheque.",
  },
  {
    id: "inss-calendario",
    label: "INSS e Calendário",
    description: "Quando o benefício cai na conta e qual folha está sendo paga.",
  },
  {
    id: "direitos-60",
    label: "Direitos 60+",
    description: "Descontos, gratuidades e a Farmácia Popular: o que a regra prevê e o balcão precisa confirmar.",
  },
  {
    id: "aposentadoria",
    label: "Aposentadoria",
    description: "Benefício, pensão por morte, trabalho depois de aposentar e a jornada 5x2.",
  },
];

export const articles: Article[] = [
  farmaciaPopular,
  isencaoIr,
  megaDaVirada,
  prazoInss,
  contasJaneiro,
  pagamentoDezembro,
  pensaoPorMorte,
  pagamentoMinimo,
  tetoJuros,
  chequeRotativo,
  salarioMinimo,
  descontos60,
  calendarioInss,
  escala5x2,
];

export function getCategory(id: CategoryId) {
  const category = categories.find((item) => item.id === id);
  if (!category) {
    throw new Error(`Categoria desconhecida: ${id}`);
  }
  return category;
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function relatedArticles(slug: string, limit = 3) {
  const current = getArticle(slug);
  if (!current) return [];
  const same = articles.filter(
    (article) => article.slug !== slug && article.category === current.category,
  );
  const others = articles.filter(
    (article) => article.slug !== slug && article.category !== current.category,
  );
  return [...same, ...others].slice(0, limit);
}

export function getFaq(article: Article): FaqItem[] {
  const block = article.blocks.find((item) => item.type === "faq");
  return block?.type === "faq" ? block.items : [];
}

function blockText(block: Block): string {
  switch (block.type) {
    case "p":
    case "h2":
      return block.text;
    case "callout":
      return `${block.title} ${block.text}`;
    case "ul":
    case "ol":
    case "takeaways":
      return block.items.join(" ");
    case "table":
      return [block.caption, ...block.headers, ...block.rows.flat()].join(" ");
    case "faq":
      return block.items.map((item) => `${item.question} ${item.answer}`).join(" ");
    default:
      return "";
  }
}

export function articleSearchText(article: Article) {
  const category = getCategory(article.category);
  return plainText(
    [article.title, article.description, category.label, category.description, ...article.blocks.map(blockText)].join(
      " ",
    ),
  );
}

export function readingMinutes(article: Article) {
  const text = [article.title, article.description, ...article.blocks.map(blockText)].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(5, Math.round(words / 190));
}

export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
