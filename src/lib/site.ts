export const site = {
  name: "Suor e Juros",
  handle: "@suorejuros",
  heroTitle:
    "Finanças pessoais, juros, cartão e direitos do INSS explicados na ponta do lápis",
  description:
    "Guias diretos em português com as contas reais sobre dívidas, cartão de crédito, salário mínimo, aposentadoria e calendário do INSS — direto do canal Suor e Juros.",
  basePath: "/suor-e-juros",
  url: "https://carlosg20365.github.io/suor-e-juros",
  locale: "pt-BR",
  youtube: "https://www.youtube.com/@suorejuros",
  subscribe: "https://www.youtube.com/@suorejuros?sub_confirmation=1",
  updated: "2026-12-22",
  logo: "https://carlosg20365.github.io/suor-e-juros/logo.svg",
} as const;

export const disclaimer =
  "Este guia é educativo e acompanha o canal Suor e Juros. Não é consultoria financeira, previdenciária ou jurídica. Salário mínimo, calendário do INSS, teto de juros e regra do cartão mudam por lei, decreto, resolução e portaria. Antes de decidir, confira o texto oficial em gov.br, no Meu INSS e no Banco Central do Brasil, e leia o contrato do seu banco.";

export function absoluteUrl(path: string) {
  if (path === "/") return `${site.url}/`;
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return `${site.url}${withSlash}`;
}

export function articlePath(slug: string) {
  return `/artigos/${slug}/`;
}

export function articleUrl(slug: string) {
  return absoluteUrl(articlePath(slug));
}

export function youtubeWatch(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function youtubeEmbed(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}`;
}

export function youtubeShort(videoId: string) {
  return `https://www.youtube.com/shorts/${videoId}`;
}

export function youtubeThumb(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function formatLongDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
