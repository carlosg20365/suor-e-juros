import Link from "next/link";
import { formatLongDate, site } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="masthead">
        <p className="dateline">
          <span>Finanças pessoais e INSS</span>
          <span>{formatLongDate(site.updated)}</span>
        </p>
        <div className="brand-row">
          <Link href="/" className="brand">
            <svg viewBox="0 0 64 64" aria-hidden="true" className="brand-mark">
              <rect width="64" height="64" rx="14" fill="#14532d" />
              <rect x="8" y="8" width="48" height="48" rx="8" fill="none" stroke="#faf8f4" strokeWidth="2" />
              <path
                fill="#faf8f4"
                d="M20 44.5 38.2 18.4c.5-.7 1.5-.8 2.2-.3l3.2 2.4c.7.5.8 1.5.3 2.2L25.7 49.2 18.8 50.6c-1.3.3-2.4-1-1.8-2.2L20 44.5z"
              />
              <path fill="#d6b25e" d="m18.2 46.2 4.2 3.2-4.8 1z" />
            </svg>
            <span>
              <strong>Suor e Juros</strong>
              <small>{site.handle}</small>
            </span>
          </Link>
          <a className="button button-small" href={site.subscribe} target="_blank" rel="noopener noreferrer">
            Inscreva-se
          </a>
        </div>
        <nav className="site-nav" aria-label="Seções">
          <Link href="/">Início</Link>
          <Link href="/#guias">Guias</Link>
          <Link href="/#shorts">Shorts</Link>
          <Link href="/sobre/">Sobre</Link>
          <a href={site.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
        </nav>
      </div>
    </header>
  );
}
