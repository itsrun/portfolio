import type { Publication } from "../data/publications";
import cx from "../lib/cx";

const SHOW_BADGE_SPLASH = false;

// Seed the splatter by paper so its marks stay put across views and hovers.
function inkRandom(id: string) {
  let seed = 0;
  for (const c of id) seed = Math.imul(31, seed) + c.charCodeAt(0);
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

const BLOTS = [
  `M22 20 C22 15 25 12 29 12 C32 12 34 10 37 14
   C39 16 38 18 39 20 C40 24 35 28 31 28
   C27 29 22 26 22 20Z`,
  `M21 21 C21 17 23 14 27 13 C31 11 37 13 38 17
   C39 21 37 25 34 26 C31 27 30 26 28 28
   C26 30 24 28 24 26 C24 24 21 24 21 21Z
   M19 17 C17 17 17 14 19 14 C21 14 21 17 19 17Z`,
  `M21 20 C20 17 23 14 26 14 C28 14 28 11 32 12
   C35 13 35 15 37 15 C40 15 38 18 39 20
   C40 23 36 27 33 27 C30 27 29 29 26 28
   C23 27 24 25 22 24 C20 23 22 22 21 20Z`,
];

export default function VenueBadge({
  item,
  className,
}: {
  item: Publication;
  className: string;
}) {
  return (
    <span
      className={cx(
        "isolate shrink-0 bg-neutral-700 px-1.5 py-1.25 whitespace-nowrap text-white",
        className,
      )}
    >
      {SHOW_BADGE_SPLASH && <BadgeSplash id={item.id} />}
      {item.venue.abbr}
    </span>
  );
}

function BadgeSplash({ id }: { id: string }) {
  const random = inkRandom(id);
  const angle = Math.round(random() * 42 - 25);
  const width = 5.4 + random() * 1.2;
  const left = random() > 0.8;
  const inset = left ? "12%" : `${Math.round(random() * 10 - 3)}%`;
  const blot = BLOTS[Math.floor(random() * BLOTS.length)];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 40"
      className="badge-splash pointer-events-none absolute top-0 -z-10 max-w-none scale-0 overflow-visible fill-accent group-hover:scale-100 group-has-focus-visible:scale-100"
      style={{
        width: `min(${width}em, 7.5rem)`,
        [left ? "left" : "right"]: inset,
        translate: `${left ? -50 : 53}% -62%`,
      }}
    >
      <g
        transform={`translate(30 20) scale(${left ? -1 : 1} 1) rotate(${angle}) translate(-30 -20)`}
      >
        <path className="ink-pool" d={blot} />
        <path className="ink-streak" d="M42 12C45 10 49 6 50 8S46 10 42 12Z" />
        {Array.from({ length: 13 }, (_, i) => (
          <circle
            key={i}
            className="ink-drop"
            cx={Math.round(11 + random() * 44)}
            cy={Math.round(i % 3 ? 3 + random() * 12 : 19 + random() * 13)}
            r={0.5 + random() ** 2 * 1.35}
          />
        ))}
      </g>
      {/* Outside the rotated group, so it always falls straight down. */}
      <ellipse className="ink-fall" cx="30" cy="20" rx="2.4" ry="2.4" />
    </svg>
  );
}
