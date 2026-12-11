"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type Packery from "packery";

const itemSelector = "[data-packery-item]";

// Packery lays out the cards from the lg breakpoint (--breakpoint-lg in
// globals.css) up. Below it the cards are a CSS grid; see the className below.
const packedQuery = "(min-width: 75rem)";

// Horizontal gap between cards, set per breakpoint by --gap-x on the grid.
const readGutter = (grid: HTMLElement) =>
  parseFloat(getComputedStyle(grid).getPropertyValue("--gap-x")) || 18;

// Packery sizes the grid from its items' margin boxes. At 2xl the cards' -12px
// bottom margins would leave the last ones hanging below the grid, so fit the
// grid to the items' visible bottoms instead. offsetTop and offsetHeight are in
// the same units Packery lays items out in (and style.height is set in), even
// where the page is scaled with CSS zoom, which getBoundingClientRect is not.
function fitHeight(grid: HTMLElement) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>(itemSelector));
  const bottom = Math.max(...items.map((i) => i.offsetTop + i.offsetHeight));
  grid.style.height = `${bottom}px`;
}

// Starts Packery on the grid. Returns a function that stops it; with
// keepHeight the grid keeps its height until Packery starts again, so Fast
// Refresh does not collapse the page in between.
function startPackery(grid: HTMLElement) {
  let stopped = false;
  let frame = 0;
  let layout: Packery | undefined;
  let observer: ResizeObserver | undefined;

  const scheduleLayout = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (stopped || !layout) return;
      layout.options.gutter = readGutter(grid);
      layout.layout();
      fitHeight(grid);
    });
  };

  async function initialize() {
    const { default: PackeryConstructor } = await import("packery");
    await document.fonts.ready;
    if (stopped) return;

    const scrollPosition = { left: window.scrollX, top: window.scrollY };
    // Keep the page tall while Packery switches from normal flow to positioning.
    grid.style.minHeight = `${grid.getBoundingClientRect().height}px`;
    grid.dataset.packed = "true";
    layout = new PackeryConstructor(grid, {
      itemSelector,
      gutter: readGutter(grid),
      percentPosition: true,
      transitionDuration: 0,
      resize: false,
    });
    fitHeight(grid);
    grid.style.removeProperty("min-height");
    if (
      window.scrollX !== scrollPosition.left ||
      window.scrollY !== scrollPosition.top
    ) {
      window.scrollTo({ ...scrollPosition, behavior: "instant" });
    }

    let previousWidth = grid.getBoundingClientRect().width;
    observer = new ResizeObserver((entries) => {
      let changed = false;
      for (const entry of entries) {
        if (entry.target !== grid) {
          changed = true;
        } else if (entry.contentRect.width !== previousWidth) {
          previousWidth = entry.contentRect.width;
          changed = true;
        }
      }
      if (changed) scheduleLayout();
    });
    observer.observe(grid);
    grid.querySelectorAll(itemSelector).forEach((item) => {
      observer?.observe(item);
    });
    grid.addEventListener("load", scheduleLayout, true);
    document.fonts.addEventListener("loadingdone", scheduleLayout);
  }

  const stop = (keepHeight: boolean) => {
    stopped = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    grid.removeEventListener("load", scheduleLayout, true);
    document.fonts.removeEventListener("loadingdone", scheduleLayout);
    if (layout && keepHeight) {
      grid.style.minHeight = `${grid.getBoundingClientRect().height}px`;
    } else {
      grid.style.removeProperty("min-height");
    }
    layout?.destroy();
    grid.style.removeProperty("height");
    delete grid.dataset.packed;
  };

  initialize().catch((error) => {
    if (stopped) return;
    stop(false);
    console.error("Could not initialize the publication layout", error);
  });

  return stop;
}

export default function PackedGrid({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // Packery runs only while the window is at least lg wide.
    const query = window.matchMedia(packedQuery);
    let stop: ((keepHeight: boolean) => void) | undefined;
    const sync = () => {
      if (query.matches && !stop) {
        stop = startPackery(grid);
      } else if (!query.matches && stop) {
        stop(false);
        stop = undefined;
      }
    };
    sync();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      stop?.(true);
    };
  }, [children]);

  return (
    <div
      ref={gridRef}
      className={
        // Below lg: one column of cards, which order themselves; see
        // LIST_PLACEMENT in pub.tsx.
        "grid grid-cols-1 gap-y-8 " +
        // From lg, until Packery takes over: a wrapping row of items. Packery
        // uses one gutter for both axes. At 2xl the gutter grows to 30px and
        // each card's -12px bottom margin keeps the vertical gap at 18px.
        "relative [--gap-x:18px] lg:flex lg:flex-wrap lg:items-start lg:gap-6 data-[packed=true]:block 2xl:[--gap-x:30px] 2xl:data-[packed=true]:*:-mb-3"
      }
    >
      {children}
    </div>
  );
}
