import Link from "next/link";
import { Fragment } from "react";

const TOKEN = /(\[[^\]]+\]\([^)]+\))/g;

function isSafeHref(href: string) {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  try {
    const url = new URL(href);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <Fragment key={index}>{part}</Fragment>;
        const label = match[1];
        const href = match[2];
        if (!isSafeHref(href)) return <Fragment key={index}>{label}</Fragment>;
        if (href.startsWith("/")) {
          return (
            <Link key={index} href={href}>
              {label}
            </Link>
          );
        }
        return (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      })}
    </>
  );
}
