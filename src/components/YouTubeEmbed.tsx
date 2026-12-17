import { youtubeEmbed, youtubeWatch } from "@/lib/site";

export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <figure className="video-block">
      <div className="video-frame">
        <iframe
          src={youtubeEmbed(videoId)}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption>
        <a href={youtubeWatch(videoId)} target="_blank" rel="noopener noreferrer">
          Assistir no YouTube
        </a>
      </figcaption>
    </figure>
  );
}
