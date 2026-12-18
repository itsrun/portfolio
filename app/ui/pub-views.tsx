"use client";

import { useState, type ReactNode } from "react";

const VIEWS = [
  { label: "Featured", showAll: false },
  { label: "All", showAll: true },
];

// Switches between the featured papers and the full list, with a
// "Featured / All" switch above them.
export default function PubViews({
  cards,
  list,
  all,
}: {
  // The featured papers as cards, shown from sm.
  cards: ReactNode;
  // The same papers as list entries, which replace the cards below sm.
  list: ReactNode;
  // Every paper, one per row.
  all: ReactNode;
}) {
  const [showAll, setShowAll] = useState(false);

  return (
    // Where the switch sits (breakpoints in globals.css):
    // - Below sm it sits above a divider, aligned to the left.
    // - From sm it is in the flow, right aligned above the first card.
    // - From lg it floats over the top-right corner of the first cover,
    //   which is blank, and takes no space of its own.
    <div className="relative">
      {/* Not shown, but names the section and keeps the headings in order. */}
      <h2 id="publications-title" className="sr-only">
        Publications
      </h2>
      <div
        role="group"
        aria-label="Publications to show"
        className="
          flex gap-1.5 text-sm font-medium
          max-sm:border-b max-sm:border-neutral-200
          sm:mb-3 sm:justify-end sm:pr-1 sm:text-[15px]
          lg:absolute lg:top-0 lg:right-0 lg:z-10 lg:mb-0
        "
      >
        {VIEWS.map((view, index) => {
          const active = view.showAll === showAll;
          return (
            <span key={view.label} className="flex gap-1.5 max-sm:items-center">
              {index > 0 && (
                <span aria-hidden="true" className="text-neutral-300">
                  /
                </span>
              )}
              <button
                type="button"
                aria-pressed={active}
                aria-controls="pub-views"
                onClick={() => setShowAll(view.showAll)}
                className={`relative max-sm:min-h-7 max-sm:min-w-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  active
                    ? "cursor-default text-ink"
                    : "cursor-pointer text-neutral-500 hover:text-accent focus-visible:text-accent sm:text-neutral-400"
                }`}
              >
                {view.label}
                {active && <SelectionInk featured={!view.showAll} />}
              </button>
            </span>
          );
        })}
      </div>
      {/* A container, so list entries can size text to this column. */}
      <div id="pub-views" className="@container">
        {showAll ? (
          all
        ) : (
          <>
            <div className="max-sm:hidden">{cards}</div>
            <div className="sm:hidden">{list}</div>
          </>
        )}
      </div>
    </div>
  );
}

function SelectionInk({ featured }: { featured: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute top-[calc(50%+0.47em)] left-1/2 -translate-x-1/2 fill-accent ${
        featured ? "h-[0.62em] w-[108%]" : "h-[0.42em] w-[68%]"
      }`}
      viewBox={featured ? "0 0 70 10" : "0 0 44 6"}
      preserveAspectRatio="none"
    >
      {featured ? (
        <>
          <path
            fillRule="evenodd"
            d="M7 7.1 9 3.5 18 3.2 14 2.9 38 2.2 36 2 63 1
               53 2.4 60 2 43 4.2 50 3.9 30 5.6 33 5.1 12 6.8 14 6.2Z
               M10 5.1 22 4 16 4.9Z M23 4.6 43 3 35 4Z M44 2.5 54 1.9 49 2.5Z"
          />
          <path d="M52 5.4Q59 3 59 4.5T52 5.4Z" />
          <circle cx="64" cy="3.7" r="1.2" />
          <circle cx="68" cy="1.5" r=".65" />
          <circle cx="60" cy="7" r=".55" />
          <circle cx="13" cy="8.5" r=".75" />
        </>
      ) : (
        <path d="M1 5.4 2.5 2.6 9 2.2 7 2 43 .6 35 1.8 39 1.7 25 3.4 29 3.2 7 5 4 4.8Z" />
      )}
    </svg>
  );
}
