import Bio from "./section/bio";
import Publications from "./section/pub";

export default function Home() {
  return (
    <>
      <a
        className="fixed top-[12px] left-[12px] z-10 -translate-y-[160%] bg-[#161616] px-[16px] py-[12px] text-white focus:translate-y-0"
        href="#pub"
      >
        Skip to publications
      </a>
      {/* The breakpoints are described in globals.css. Between sm and md, and
          between lg and xl, CSS zoom scales the layout with the window by
          --page-zoom (set in layout.tsx), so text, images and spacing shrink
          together and the layout never changes. Without JavaScript the scale
          is fixed at the smallest of its range. Below lg the publication
          column is one lead card wide (--lead-w, which pub.tsx's cards
          share) and the two columns are centred. */}
      <main
        className="
          mx-auto grid items-start
          [--lead-w:36rem] [--text-w:22rem]

          w-[calc(100%_-_clamp(2.5rem,9.2vw,5rem))] pt-[clamp(1.5rem,4.6vw,2.5rem)] pb-8

          sm:w-[calc(100%_-_4rem)] sm:justify-center sm:gap-x-8 sm:py-9
          sm:grid-cols-[300px_minmax(0,var(--lead-w))]
          sm:grid-rows-[1fr_auto]
          sm:max-md:[zoom:var(--page-zoom,0.88)]

          lg:ml-10 lg:max-w-[79.875rem] lg:justify-normal
          lg:grid-cols-[300px_minmax(0,1fr)]
          lg:max-xl:[zoom:var(--page-zoom,0.89)]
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
          <time dateTime="2026-12-11">December 11, 2026</time>.
        </footer>
      </main>
    </>
  );
}
