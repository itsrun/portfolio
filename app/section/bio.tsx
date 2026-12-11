import ExternalLink from "../ui/external-link";
import Contact from "./contact";

export default function Bio() {
  return (
    <section
      id="bio"
      aria-labelledby="profile-name"
      className="
        max-2xs:grid max-2xs:grid-cols-[min(36%,9.5rem)_minmax(0,1fr)] 3xs:max-2xs:grid-rows-[auto_1fr_auto_auto_1fr] max-3xs:grid-rows-[auto_1fr_auto_1fr_auto]
        max-2xs:items-start max-2xs:gap-x-4 max-2xs:gap-y-(--bio-gap)
        2xs:max-sm:grid 2xs:max-sm:grid-cols-[minmax(0,1fr)_min(32%,13rem)]
        2xs:max-sm:grid-rows-[1fr_auto_auto_auto_1fr] 2xs:max-sm:items-start
        2xs:max-sm:gap-x-[clamp(1rem,4vw,2rem)]
        max-sm:[--bio-gap:clamp(0.75rem,4vw,2rem)]
      "
    >
      <header className="max-sm:@container max-2xs:col-span-2 2xs:max-sm:row-start-2 2xs:max-sm:mb-(--bio-gap)">
        <h1
          id="profile-name"
          className="mt-0.25 text-6xl leading-none font-bold tracking-tighter text-neutral-900 max-sm:text-[min(3.75rem,20.3cqi)]"
        >
          <span className="underline decoration-dotted decoration-3 underline-offset-5 text-heading-accent">
            Run
          </span>{" "}
          Huang
        </h1>
        <p className="mt-1 text-sm font-light sm:-mt-0.5 sm:text-lg">
          &quot;ruen&quot; (/ru:n/)
        </p>
      </header>
      <div
        className="
          w-full max-2xs:col-start-1 max-2xs:row-start-2 3xs:max-2xs:row-span-4 max-3xs:row-span-3 sm:mt-5 sm:w-72
          2xs:max-sm:col-start-2 2xs:max-sm:row-span-full
        "
      >
        <svg
          viewBox="0 0 506 900"
          role="img"
          aria-label="Run Huang hiking beside a mountain lake"
          className="profile-portrait block h-auto w-full"
        >
          <defs>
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
            <clipPath id="profile-color">
              <use href="/pics/glacier-outline.svg#silhouette" />
            </clipPath>
            <image
              id="profile-photo"
              href="/pics/glacier.jpeg"
              width="506"
              height="900"
            />
          </defs>
          <use href="#profile-photo" className="grayscale" />
          <use href="#profile-photo" clipPath="url(#profile-color)" />
          <use
            className="profile-ink"
            href="/pics/glacier-outline.svg#ink"
            fill="none"
          />
        </svg>
      </div>
      <p
        className="
          text-sm leading-tight text-pretty hyphens-auto tracking-[-0.02rem] text-neutral-800
          max-2xs:text-[13px] xs:max-sm:text-[14.4px]
          max-md:font-[350] max-md:text-neutral-700
          max-sm:max-w-[420px] max-2xs:col-start-2 max-2xs:row-start-3 2xs:max-sm:row-start-3 2xs:max-sm:mb-(--bio-gap)
          sm:mt-4 sm:w-72 sm:leading-5 sm:tracking-[-0.015rem]
        "
      >
        I am a Ph.D. candidate in Computer Science at the University of Southern
        California, supported by an Annenberg Fellowship. I am fortunate to be
        advised by{" "}
        <ExternalLink href="https://aceatusc.github.io">
          Prof. Souti Chattopadhyay
        </ExternalLink>
        . Previously, I earned my B.S. in Computer Science from Fudan
        University.
      </p>
      <Contact />
    </section>
  );
}
