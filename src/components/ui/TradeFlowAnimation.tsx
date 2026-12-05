import { Globe2, MapPin, Ship } from "lucide-react";

export function TradeFlowAnimation() {
  return (
    <div
      className="trade-flow"
      role="region"
      aria-label="Global import and export logistics flow to Nigeria and worldwide"
    >
      <div className="trade-flow__header">
        <div>
          <span className="eyebrow" style={{ color: "var(--color-gold-400)" }}>
            Import &amp; Export Logistics
          </span>
          <h3 className="trade-flow__title">
            Worldwide Sourcing. Primary Importation into Nigeria.
          </h3>
        </div>
        <div className="trade-flow__badges">
          <span className="trade-flow__badge">Primary Hub: Nigeria</span>
          <span className="trade-flow__badge trade-flow__badge--gold">
            Reach: Worldwide
          </span>
        </div>
      </div>

      <div className="trade-flow__stage">
        <div className="trade-flow__node">
          <div className="trade-flow__node-icon">
            <Globe2 size={18} aria-hidden="true" />
          </div>
          <span className="trade-flow__node-code">01 · WORLDWIDE</span>
          <strong className="trade-flow__node-title">Global Manufacturers</strong>
          <span className="trade-flow__node-sub">
            Factory inspection, export packing &amp; sourcing
          </span>
        </div>

        <div className="trade-flow__corridor" aria-hidden="true">
          <div className="trade-flow__track">
            <div className="trade-flow__pulse" />
          </div>
          <div className="trade-flow__keke-mover">
            <svg
              viewBox="0 0 110 64"
              width="96"
              height="56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="trade-flow__keke-svg"
            >
              {/* Canopy */}
              <path
                d="M16 18 C16 12, 22 10, 32 10 L62 10 C67 10, 71 13, 73 19 L76 28 L16 28 Z"
                fill="#0B2240"
                stroke="#EAA91B"
                strokeWidth="2"
              />
              {/* Windshield */}
              <path
                d="M62 12 L72 19 L75 28 L61 28 Z"
                fill="#C8D4E6"
                fillOpacity="0.28"
                stroke="#EAA91B"
                strokeWidth="1.5"
              />
              {/* Yellow Tricycle Body */}
              <path
                d="M14 28 L78 28 L86 38 L86 45 L14 45 Z"
                fill="#EAA91B"
              />
              {/* Front Grille */}
              <rect x="77" y="31" width="7" height="8" rx="1.5" fill="#07172D" />
              {/* Front Fender */}
              <path
                d="M80 41 C88 41, 95 43, 98 47 L78 47 Z"
                fill="#F4CC6B"
              />
              {/* Cabin Pillar */}
              <line x1="42" y1="11" x2="42" y2="45" stroke="#07172D" strokeWidth="2.2" />
              {/* Rear Wheel */}
              <g className="trade-flow__wheel" style={{ transformOrigin: "28px 49px" }}>
                <circle cx="28" cy="49" r="9" fill="#07172D" stroke="#F8FAFC" strokeWidth="2" />
                <circle cx="28" cy="49" r="3.5" fill="#EAA91B" />
              </g>
              {/* Front Wheel */}
              <g className="trade-flow__wheel" style={{ transformOrigin: "86px 49px" }}>
                <circle cx="86" cy="49" r="9" fill="#07172D" stroke="#F8FAFC" strokeWidth="2" />
                <circle cx="86" cy="49" r="3.5" fill="#EAA91B" />
              </g>
              {/* Speed lines */}
              <line x1="2" y1="33" x2="10" y2="33" stroke="#EAA91B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              <line x1="0" y1="39" x2="9" y2="39" stroke="#F4CC6B" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </svg>
          </div>
          <div className="trade-flow__corridor-label">
            <Ship size={13} aria-hidden="true" />
            <span>Import &amp; Export Freight Corridor</span>
          </div>
        </div>

        <div className="trade-flow__node trade-flow__node--primary">
          <div className="trade-flow__node-icon">
            <MapPin size={18} aria-hidden="true" />
          </div>
          <span className="trade-flow__node-code">02 · PRIMARY MARKET</span>
          <strong className="trade-flow__node-title">Nigeria &amp; Worldwide</strong>
          <span className="trade-flow__node-sub">
            Lagos hub distribution, wholesale fleets &amp; direct buyers
          </span>
        </div>
      </div>
    </div>
  );
}
