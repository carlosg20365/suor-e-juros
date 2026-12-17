export type CategoryId =
  | "dividas-juros"
  | "salario-bolso"
  | "inss-calendario"
  | "direitos-60"
  | "aposentadoria";

export type Category = {
  id: CategoryId;
  label: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Source = {
  label: string;
  href: string;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | { type: "callout"; title: string; text: string }
  | { type: "takeaways"; items: string[] }
  | { type: "faq"; items: FaqItem[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: CategoryId;
  videoId: string;
  publishedAt: string;
  updatedAt: string;
  blocks: Block[];
  sources: Source[];
};

export type Short = {
  videoId: string;
  title: string;
  articleSlug?: string;
};
