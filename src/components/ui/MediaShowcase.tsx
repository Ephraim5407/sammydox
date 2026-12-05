import { useState } from "react";
import { Film, Play } from "lucide-react";

interface VideoClip {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

const INSPECTION_VIDEOS: VideoClip[] = [
  {
    id: "clip-1",
    code: "01",
    title: "SAT Passenger Tricycle Walkaround",
    subtitle: "Exterior finish, windshield, and passenger cabin inspection",
    src: "/videos/keke-inspection-1.mp4",
    poster: "/images/sat-passenger-tricycle-yellow-factory.jpg",
  },
  {
    id: "clip-2",
    code: "02",
    title: "Factory Floor Unit & Cabin Check",
    subtitle: "Pre-shipment unit verification and assembly detail",
    src: "/videos/keke-inspection-2.mp4",
    poster: "/images/sat-passenger-tricycle-warehouse.jpg",
  },
  {
    id: "clip-3",
    code: "03",
    title: "Warehouse Fleet & Stock Lineup",
    subtitle: "Available commercial tricycles and cargo units ready for order",
    src: "/videos/keke-inspection-3.mp4",
    poster: "/images/sat-passenger-tricycle-warehouse.jpg",
  },
  {
    id: "clip-4",
    code: "04",
    title: "Commercial Mobility & Finish Demo",
    subtitle: "Detailed view of body panels, tyres, and canopy build",
    src: "/videos/keke-inspection-4.mp4",
    poster: "/images/sat-passenger-tricycle-yellow-factory.jpg",
  },
];

export function MediaShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = INSPECTION_VIDEOS[activeIndex] ?? INSPECTION_VIDEOS[0];

  return (
    <div className="media-showcase">
      <div className="media-showcase__player-wrap">
        <video
          key={current.src}
          className="media-showcase__video"
          controls
          playsInline
          preload="metadata"
          poster={current.poster}
        >
          <source src={current.src} type="video/mp4" />
          Your browser does not support embedded MP4 video playback.
        </video>
        <div className="media-showcase__caption">
          <span className="mono" style={{ color: "var(--color-gold-400)", fontSize: "0.75rem" }}>
            CLIP {current.code} / 04
          </span>
          <div>
            <strong style={{ color: "#ffffff", fontSize: "var(--text-sm)" }}>
              {current.title}
            </strong>
            <p style={{ color: "var(--color-ink-on-dark-muted)", fontSize: "var(--text-xs)", marginTop: "2px" }}>
              {current.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="media-showcase__playlist" role="tablist" aria-label="Inspection video clips">
        <div className="media-showcase__playlist-head">
          <Film size={15} aria-hidden="true" />
          <span>Factory &amp; Warehouse Videos</span>
        </div>
        {INSPECTION_VIDEOS.map((clip, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={clip.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={
                isActive
                  ? "media-showcase__item media-showcase__item--active"
                  : "media-showcase__item"
              }
              onClick={() => setActiveIndex(idx)}
            >
              <span className="media-showcase__item-index mono">{clip.code}</span>
              <span className="media-showcase__item-body">
                <span className="media-showcase__item-title">{clip.title}</span>
                <span className="media-showcase__item-sub">{clip.subtitle}</span>
              </span>
              <Play size={14} className="media-showcase__item-icon" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
