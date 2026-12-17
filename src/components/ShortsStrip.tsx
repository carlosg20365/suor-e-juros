import { shorts } from "@/lib/shorts";
import { youtubeShort, youtubeThumb } from "@/lib/site";

export function ShortsStrip() {
  return (
    <section className="shorts" id="shorts" aria-labelledby="shorts-title">
      <div className="shorts-inner">
      <div className="section-head">
        <p className="eyebrow">YouTube</p>
        <h2 id="shorts-title">Shorts em 1 minuto</h2>
        <p>Cinco explicações curtas do canal. O vídeo abre no YouTube.</p>
      </div>
      <div className="shorts-row">
        {shorts.map((short) => (
          <a
            key={short.videoId}
            className="short-card"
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
        ))}
      </div>
      </div>
    </section>
  );
}
