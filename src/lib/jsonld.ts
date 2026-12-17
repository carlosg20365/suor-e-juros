import { getCategory, getFaq, plainText } from "./content";
import { articleUrl, site, youtubeEmbed, youtubeThumb, youtubeWatch } from "./site";
import type { Article } from "./types";

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        alternateName: site.handle,
        url: `${site.url}/`,
        logo: {
          "@type": "ImageObject",
          url: site.logo,
        },
        sameAs: [site.youtube],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: `${site.url}/`,
        inLanguage: site.locale,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${site.url}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function articleJsonLd(article: Article) {
  const url = articleUrl(article.slug);
  const category = getCategory(article.category);
  const faq = getFaq(article);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${site.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.label,
            item: `${site.url}/?categoria=${category.id}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: url,
          },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        inLanguage: site.locale,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: url,
        articleSection: category.label,
        image: youtubeThumb(article.videoId),
        author: {
          "@type": "Organization",
          name: site.name,
          url: site.youtube,
        },
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: `${site.url}/`,
          logo: {
            "@type": "ImageObject",
            url: site.logo,
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: plainText(item.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: plainText(item.answer),
          },
        })),
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: article.title,
        description: article.description,
        thumbnailUrl: youtubeThumb(article.videoId),
        embedUrl: youtubeEmbed(article.videoId),
        contentUrl: youtubeWatch(article.videoId),
        inLanguage: site.locale,
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: site.youtube,
        },
      },
    ],
  };
}
