import Link from "next/link";
import { shorts } from "@/lib/shorts";
import { articlePath, youtubeShort, youtubeThumb } from "@/lib/site";

export function ShortsStrip() {
  return (
    <section className="shorts" id="shorts" aria-labelledby="shorts-title">
      <div className="shorts-inner">
      <div className="section-head">
        <p className="eyebrow">YouTube</p>
        <h2 id="shorts-title">Shorts em 1 minuto</h2>
        <p>Treze explicações curtas do canal. O vídeo abre no YouTube.</p>
      </div>
      <div className="shorts-row">
        {shorts.map((short) => (
          <article key={short.videoId} className="short-card">
            <a
              className="short-video"
              href={youtubeShort(short.videoId)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="short-thumb">
                <img
                  src={youtubeThumb(short.videoId)}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
                <span className="short-time">1 min</span>
              </span>
              <span className="short-title">{short.title}</span>
            </a>
            {short.articleSlug ? (
              <Link className="short-guide" href={articlePath(short.articleSlug)}>
                Leia o guia
              </Link>
            ) : null}
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
