"use client";

import { useState, type ReactNode } from "react";
import PackedGrid from "./packed-grid";

const VIEWS = [
  { label: "Featured", showAll: false },
  { label: "All", showAll: true },
];

// Switches between the featured cards and the full list, with a
// "Featured / All" switch above them.
export default function PubViews({
  featured,
  featuredList,
  all,
}: {
  // Cards for the featured view, laid out by Packery.
  featured: ReactNode;
  // The same papers as list entries, which replace the cards below sm.
  featuredList: ReactNode;
  // The full list, one paper per row.
  all: ReactNode;
}) {
  const [showAll, setShowAll] = useState(false);

  return (
    // Where the switch sits (breakpoints in globals.css):
    // - Below sm the switch sits above the divider, aligned to the left.
    // - From sm it is in the flow, right aligned above the first card.
    // - From lg it floats over the top-right corner of the first cover,
    //   which is blank, and takes no space of its own.
    <div className="relative">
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
                className={`border-0 bg-transparent p-0 max-sm:min-h-7 max-sm:min-w-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  active
                    ? "cursor-default text-neutral-900"
                    : "cursor-pointer text-neutral-400 max-sm:text-neutral-500 hover:text-heading-accent focus-visible:text-heading-accent"
                }`}
              >
                {view.label}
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
            <div className="max-sm:hidden">
              <PackedGrid>{featured}</PackedGrid>
            </div>
            <div className="sm:hidden">{featuredList}</div>
          </>
        )}
      </div>
    </div>
  );
}
