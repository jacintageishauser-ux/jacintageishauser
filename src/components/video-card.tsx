import { Play } from "lucide-react";

import type { PortfolioVideo } from "@/lib/portfolio-data";

type VideoCardProps = {
  video: PortfolioVideo;
  onSelect: (video: PortfolioVideo) => void;
  featured?: boolean;
};

export function VideoCard({ video, onSelect, featured = false }: VideoCardProps) {
  return (
    <button
      type="button"
      className="group block w-full text-left outline-hidden"
      onClick={() => onSelect(video)}
      aria-label={`Reproducir video: ${video.title}`}
    >
      <div className={`relative overflow-hidden bg-navy ${featured ? "rounded-[22px]" : "rounded-[18px]"}`}>
        <img
          src={video.poster}
          alt={`Portada del video ${video.title}`}
          className="aspect-[9/16] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/5 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cream/70 bg-cream/15 text-cream backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-cream group-hover:text-wine group-focus-visible:bg-cream group-focus-visible:text-wine">
          <Play className="ml-0.5 size-5" fill="currentColor" strokeWidth={1.5} />
        </span>
        {featured ? (
          <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky">{video.brand}</p>
            <p className="font-serif text-[28px] leading-none">{video.title}</p>
          </div>
        ) : null}
      </div>
      {!featured ? (
        <div className="px-0.5 pt-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-wine">{video.brand}</p>
          <h3 className="mt-1.5 font-serif text-[23px] leading-[1.05] text-navy transition-colors group-hover:text-wine">
            {video.title}
          </h3>
          <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-navy/65">
            Ver video <span aria-hidden="true">↗</span>
          </span>
        </div>
      ) : null}
    </button>
  );
}
