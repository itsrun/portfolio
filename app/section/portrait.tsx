// The outline of me in the photo, in the photo's coordinates (506 by 900).
const SILHOUETTE = `
  M -8 659 L 12 637 Q 24 592 35 575
  C 46 558 47 545 43 526 S 37 487 34 475
  L 19 415 Q 8 357 44 304
  Q 62 272 115 254 L 120 233 Q 157 221 205 233
  C 248 244 286 236 320 286
  L 331 322 L 308 371 Q 313 412 287 449
  Q 292 498 266 548 L 240 601 L 221 613 L 208 643
  Q 237 666 254 726 L 268 755 L 259 807
  Q 282 858 288 908 L -8 908 Z`;

const HALFTONE_OFFSET = "translate(17 7)";

// Blobs that thicken the outline along the hair, jaw and shoulder. Each is
// stroked as wide as a variable that the hover animation changes
// (profile-line-boil in globals.css), so the ink swells and thins.
const TAPERS = [
  {
    // Behind the ear, down the nape and into the left shoulder.
    ink: "--shoulder-ink",
    d: `M 19 415 C 20 426 25 448 34 475
        C 30 451 25 429 19 415 Z
        M 34 475 C 37 487 35 496 43 526
        C 41 502 41 488 34 475 Z
        M 43 526 C 44 545 45 558 35 575
        C 47 558 50 545 43 526 Z
        M 35 575 Q 21 592 12 637 Q 28 592 35 575 Z`,
  },
  {
    ink: "--hair-ink",
    d: "M 18 409 Q 5 354 37 301 Q 61 263 115 254 Q 70 271 49 308 Q 18 353 18 409 Z",
  },
  {
    ink: "--hair-ink",
    d: "M 314 278 Q 329 298 338 321 Q 328 346 308 371 L 325 321 Z",
  },
  {
    ink: "--jaw-ink",
    d: "M 271 537 Q 256 580 244 605 L 226 617 L 208 643 L 217 610 L 236 597 Q 254 567 271 537 Z",
  },
  {
    ink: "--shoulder-ink",
    d: "M 240 689 Q 258 719 275 753 Q 269 777 259 807 L 261 756 Q 255 731 240 689 Z",
  },
];

// The photo in grayscale, with me in colour inside a hand-drawn outline.
// Hovering it makes the outline wobble: the animation swaps between the two
// displacement filters defined here.
//
// Everything is in this one SVG and uses SVG's own filters and clipping:
// Safari ignores CSS filters on elements inside an SVG, and is unreliable
// with references to another SVG file.
export default function Portrait() {
  return (
    <svg
      viewBox="0 0 506 900"
      role="img"
      aria-label="Run Huang hiking beside a mountain lake"
      className="profile-portrait block h-auto w-full"
    >
      <defs>
        {/* Fade the line where the offset halftone extends past the portrait. */}
        <filter id="profile-ink-fade">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <mask id="profile-outline-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="506" height="900">
          <rect width="506" height="900" fill="white" />
          <path
            d={SILHOUETTE}
            transform={HALFTONE_OFFSET}
            fill="black"
            stroke="black"
            strokeWidth="3"
            filter="url(#profile-ink-fade)"
          />
        </mask>
        <pattern id="profile-benday" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <circle cx="4" cy="4" r="2.8" fill="currentColor" className="text-accent" />
        </pattern>
        {[1, 2].map((seed) => (
          <filter
            key={seed}
            id={`profile-ink-${seed}`}
            filterUnits="userSpaceOnUse"
            x="-8"
            y="180"
            width="365"
            height="734"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.026"
              numOctaves="2"
              seed={seed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="11"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        ))}
        <filter id="profile-gray" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id="profile-color">
          <path d={SILHOUETTE} />
        </clipPath>
      </defs>

      <image
        href="/pics/glacier.jpeg"
        width="506"
        height="900"
        filter="url(#profile-gray)"
      />
      {/* Offset dots peek out from behind the ink like a second print pass. */}
      <path d={SILHOUETTE} transform={HALFTONE_OFFSET} fill="url(#profile-benday)" />
      <image
        href="/pics/glacier.jpeg"
        width="506"
        height="900"
        clipPath="url(#profile-color)"
      />

      <g className="profile-ink text-accent" fill="none" stroke="currentColor">
        <path
          d={SILHOUETTE}
          strokeWidth="2"
          strokeLinejoin="round"
          mask="url(#profile-outline-mask)"
        />
        <g fill="currentColor" strokeLinejoin="round">
          {TAPERS.map(({ ink, d }) => (
            <path key={d} d={d} style={{ strokeWidth: `var(${ink}, 0)` }} />
          ))}
        </g>
        {/* A crooked lightning bolt and two brush flicks above the hair. */}
        <path
          fill="currentColor"
          stroke="none"
          d="M 104 225 L 79 205 L 90 205 L 74 183 L 101 202 L 92 203 Z"
        />
        <path
          fill="currentColor" stroke="none"
          d="M 116 217 Q 104 201 105 187 L 111 191 Z
             M 126 215 L 131 195 L 137 190 L 135 201 Z"
        />
        {/* Loose strokes at the hairline, jaw and shoulder. */}
        <path
          strokeWidth="2.8"
          strokeLinecap="round"
          d="M 123 229 Q 149 221 173 226
             M 317 373 L 315 396 M 323 380 L 321 392
             M 278 754 L 273 779"
        />
      </g>
    </svg>
  );
}
