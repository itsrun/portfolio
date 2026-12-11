import Bio from "./section/bio";
import Publications from "./section/publications";

// Change this when the page's content changes.
const LAST_UPDATED = "2026-12-11";

const longDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function Home() {
  return (
    <>
      <a
        className="fixed top-3 left-3 z-10 -translate-y-[160%] bg-ink px-4 py-3 text-white focus:translate-y-0"
        href="#publications"
      >
        Skip to publications
      </a>
      {/* The breakpoints are described in globals.css. From sm and from lg,
          CSS zoom scales the layout with the window by --page-zoom (set in
          layout.tsx), so text, images and spacing shrink together and the
          layout never changes. The scale reaches 1 at about md and xl.
          Without JavaScript it is fixed: the smallest of its range below md
          and xl, and 1 above them. Below lg the publication
          column is one lead card wide and the two columns are centred.

          --lead-w and --text-w are the widths of a lead card and of a regular
          card's text (see ui/publication-cards.tsx). */}
      <main
        className="
          mx-auto grid items-start
          [--lead-w:36rem] [--text-w:22rem]

          w-[calc(100%_-_clamp(2.5rem,9.2vw,5rem))] pt-[clamp(1.5rem,4.6vw,2.5rem)] pb-8

          sm:w-[calc(100%_-_4rem)] sm:justify-center sm:gap-x-8 sm:py-9
          sm:grid-cols-[300px_minmax(0,var(--lead-w))]
          sm:grid-rows-[1fr_auto]
          sm:max-md:[zoom:var(--page-zoom,0.88)] md:max-lg:[zoom:var(--page-zoom,1)]

          lg:ml-10 lg:max-w-[79.875rem] lg:justify-normal
          lg:grid-cols-[300px_minmax(0,1fr)]
          lg:max-xl:[zoom:var(--page-zoom,0.89)] xl:[zoom:var(--page-zoom,1)]
          xl:ml-[max(2.5rem,calc((100%_-_79.875rem)/2))]

          2xl:ml-[calc((100%_-_81.375rem)/2)] 2xl:max-w-[81.375rem]
          2xl:gap-x-10 2xl:pt-10.5
        "
      >
        <aside className="min-w-0" aria-label="About Run Huang">
          <Bio />
        </aside>
        <div className="min-w-0 max-sm:mt-5 sm:col-start-2 sm:row-span-2 sm:row-start-1">
          <Publications />
        </div>
        <footer className="mt-6 text-xs text-neutral-500 sm:col-start-1 sm:row-start-2">
          Last updated{" "}
          <time dateTime={LAST_UPDATED}>
            {longDate.format(new Date(LAST_UPDATED))}
          </time>
          .
        </footer>
      </main>
    </>
  );
}
