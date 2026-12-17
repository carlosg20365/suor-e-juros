import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { HomeExplorer } from "@/components/HomeExplorer";
import { JsonLd } from "@/components/JsonLd";
import { ShortsStrip } from "@/components/ShortsStrip";
import { SubscribeBand } from "@/components/SubscribeBand";
import { articleSearchText, articles, categories, readingMinutes } from "@/lib/content";
import { homeJsonLd } from "@/lib/jsonld";
import { formatLongDate, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Suor e Juros — Finanças pessoais, juros, cartão e direitos do INSS",
  },
  description: site.description,
  alternates: { canonical: `${site.url}/` },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}/`,
    siteName: site.name,
    title: "Suor e Juros — Finanças pessoais, juros, cartão e direitos do INSS",
    description: site.description,
  },
};

export default function HomePage() {
  const cards = articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    categoryLabel: categories.find((item) => item.id === article.category)?.label ?? article.category,
    readingMinutes: readingMinutes(article),
    publishedLabel: formatLongDate(article.publishedAt),
    searchText: articleSearchText(article),
  }));

  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <ShortsStrip />
      <HomeExplorer articles={cards} categories={categories} />
      <SubscribeBand />
    </>
  );
}
