import ExternalLink from "../ui/external-link";
import Contact from "./contact";
import Portrait from "./portrait";

// The name, portrait, bio and contact links. From sm they are stacked in the
// page's left column. Below sm they form a grid (breakpoints in globals.css):
// - Below 2xs: the name on top, then the portrait on the left beside the bio.
//   The links go under the bio from 3xs, and under both below it.
// - From 2xs: the portrait on the right, as tall as the name, bio and links
//   beside it, which are centred on it by the 1fr rows above and below them.
export default function Bio() {
  return (
    <section
      id="bio"
      aria-labelledby="profile-name"
      className="
        max-sm:grid max-sm:items-start max-sm:[--bio-gap:clamp(0.75rem,4vw,2rem)]
        max-2xs:grid-cols-[min(36%,9.5rem)_minmax(0,1fr)] max-2xs:gap-x-4 max-2xs:gap-y-(--bio-gap)
        max-3xs:grid-rows-[auto_1fr_auto_1fr_auto]
        3xs:max-2xs:grid-rows-[auto_1fr_auto_auto_1fr]
        2xs:max-sm:grid-cols-[minmax(0,1fr)_min(32%,13rem)] 2xs:max-sm:grid-rows-[1fr_auto_auto_auto_1fr]
        2xs:max-sm:gap-x-[clamp(1rem,4vw,2rem)]
      "
    >
      <header className="max-sm:@container max-2xs:col-span-2 2xs:max-sm:row-start-2 2xs:max-sm:mb-(--bio-gap)">
        <h1
          id="profile-name"
          className="mt-0.25 text-6xl leading-none font-bold tracking-tighter text-neutral-900 max-sm:text-[min(3.75rem,20.3cqi)]"
        >
          <span className="text-accent underline decoration-dotted decoration-3 underline-offset-5">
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
          w-full sm:mt-5 sm:w-72
          max-2xs:col-start-1 max-2xs:row-start-2 max-3xs:row-span-3 3xs:max-2xs:row-span-4
          2xs:max-sm:col-start-2 2xs:max-sm:row-span-full
        "
      >
        <Portrait />
      </div>
      <p
        className="
          text-sm leading-tight tracking-[-0.02rem] text-pretty text-neutral-800 hyphens-auto [-webkit-hyphens:auto]
          max-md:font-[350] max-md:text-neutral-700
          max-sm:row-start-3 max-sm:max-w-[420px] max-2xs:col-start-2 max-2xs:text-[13px]
          2xs:max-sm:mb-(--bio-gap) xs:max-sm:text-[14.4px]
          sm:mt-4 sm:w-72 sm:leading-5 sm:tracking-[-0.015rem]
        "
      >
        I am a Ph.D. candidate in Computer Science at the University of Southern
        California, supported by an Annenberg Fellowship. I am fortunate to be
        advised by{" "}
        <ExternalLink href="https://aceatusc.github.io" className="underline">
          Prof. Souti Chattopadhyay
        </ExternalLink>
        . Previously, I earned my B.S. in Computer Science from Fudan
        University.
      </p>
      <Contact />
    </section>
  );
}
