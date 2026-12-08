type UsaMapProps = {
  className?: string;
  showPins?: boolean;
};

const USA_BASE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Blank_US_Map_%28states_only%29.svg/960px-Blank_US_Map_%28states_only%29.svg.png";

/**
 * USA board: Wikimedia blank contiguous map + corridor overlays.
 * Credit: Wikimedia Commons (Blank US Map states only).
 */
export function UsaMap({ className, showPins = true }: UsaMapProps) {
  return (
    <div className={className ?? "usa-map"}>
      <div className="usa-map__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="usa-map__base"
          src={USA_BASE}
          alt=""
          width={960}
          height={593}
          decoding="async"
        />
        <svg
          className="usa-map__overlay"
          viewBox="0 0 960 593"
          aria-hidden="true"
        >
          <path
            d="M140 390 C300 350 480 320 660 310 C760 305 820 330 870 370"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="8 10"
            opacity="0.28"
          />
          <path
            d="M160 290 C320 255 520 260 700 285 C790 298 840 275 885 230"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3.25"
            strokeLinecap="round"
          />
          {showPins ? (
            <g>
              <circle cx="210" cy="345" r="8" fill="var(--color-ink)" />
              <circle cx="210" cy="345" r="3" fill="var(--color-paper)" />
              <rect
                x="500"
                y="255"
                width="13"
                height="13"
                transform="rotate(45 506.5 261.5)"
                fill="var(--color-ink)"
              />
              <polygon
                points="830,265 840,283 820,283"
                fill="var(--color-accent)"
              />
            </g>
          ) : null}
        </svg>
      </div>
    </div>
  );
}

export const USA_MAP_CREDIT = {
  href: "https://commons.wikimedia.org/wiki/File:Blank_US_Map_(states_only).svg",
  name: "Blank US Map",
};
