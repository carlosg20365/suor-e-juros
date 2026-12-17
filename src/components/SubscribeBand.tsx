import { site } from "@/lib/site";

export function SubscribeBand({
  videoUrl,
  title = "A conta explicada em voz alta.",
  text = "Os guias deste portal acompanham os vídeos do canal Suor e Juros. Inscreva-se para não perder a próxima conta.",
}: {
  videoUrl?: string;
  title?: string;
  text?: string;
}) {
  return (
    <aside className="subscribe">
      <p className="eyebrow">Canal {site.handle}</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="actions">
        {videoUrl ? (
          <a className="button button-ghost" href={videoUrl} target="_blank" rel="noopener noreferrer">
            Assistir este vídeo
          </a>
        ) : null}
        <a className="button" href={site.subscribe} target="_blank" rel="noopener noreferrer">
          Inscreva-se no canal
        </a>
      </div>
    </aside>
  );
}
