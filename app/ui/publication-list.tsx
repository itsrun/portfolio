import type { ReactNode } from "react";
import type { Publication } from "../data/publications";
import cx from "../lib/cx";
import { isFirst, listNumber, listOrder, newestFirst } from "../lib/publications";
import ExternalLink from "./external-link";
import { Accented, Authors } from "./publication-text";
import VenueBadge from "./venue-badge";
import SunkenNumber from "./sunken-number";

// Papers as list entries, one per row: the Featured view below sm (from sm
// it is cards; see publication-cards.tsx) and the All view at every size.

const ENTRY = "group relative border-b border-neutral-200 max-sm:isolate";
const ENTRY_TEXT = "min-w-0 max-sm:w-fit max-sm:max-w-full";
const ENTRY_VENUE = "inline-block text-sm leading-none font-semibold tracking-[-0.016em]";

// Where the cover goes depends on the width:
// - Below 2xs it sits above the text, with the venue badge on its lower edge.
// - From 2xs to xs it is hidden.
// - From xs to sm it sits on the right: behind the text, or, when floated,
//   as an image the text wraps around.
// - From sm (the All view only) it is placed by className.
function EntryCover({
  item,
  eager,
  floated,
  className,
}: {
  item: Publication;
  eager?: boolean;
  floated?: boolean;
  className?: string;
}) {
  return (
    <div className="max-2xs:relative max-2xs:mb-3 2xs:contents">
      <img
        src={item.cover}
        alt={`Cover for ${item.title}`}
        className={cx(
          "block aspect-video w-full object-contain object-center grayscale 2xs:max-xs:hidden xs:max-sm:w-[min(40%,14rem)] xs:max-sm:object-right sm:group-hover:grayscale-0",
          floated
            ? "xs:max-sm:float-right xs:max-sm:ml-4"
            : "xs:max-sm:pointer-events-none xs:max-sm:absolute xs:max-sm:top-1/2 xs:max-sm:right-0 xs:max-sm:-z-10 xs:max-sm:max-h-[calc(100%_-_2rem)] xs:max-sm:-translate-y-1/2",
          className,
        )}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <VenueBadge
        item={item}
        className={cx(ENTRY_VENUE, "absolute bottom-1 left-0 2xs:hidden")}
      />
    </div>
  );
}

// The entry's heading. Its link covers the whole entry.
function EntryHeading({
  item,
  className,
  children,
}: {
  item: Publication;
  className: string;
  children: ReactNode;
}) {
  return (
    <h3 className={cx("text-headline", className)}>
      {item.paper ? (
        <ExternalLink
          href={item.paper}
          className="after:absolute after:inset-0 max-sm:hover:no-underline!"
        >
          {children}
        </ExternalLink>
      ) : (
        children
      )}
    </h3>
  );
}

function EntryAuthors({ item }: { item: Publication }) {
  return (
    <Authors
      authors={item.authors}
      className="mt-1.5 min-w-0 text-[13px] leading-tight text-neutral-600 max-sm:tracking-tight max-sm:[contain:inline-size] sm:truncate sm:text-neutral-500"
    />
  );
}

// A paper in the Featured view below sm: venue, headline, description,
// authors and award, with the paper's number at the lower right.
function FeaturedEntry({ item }: { item: Publication }) {
  const lead = item.feature === "lead";

  return (
    <li
      className={cx(
        ENTRY,
        "pt-4 [--number:1.75rem] xs:pt-5",
        item.cover && "xs:max-sm:publication-glass",
      )}
    >
      {item.cover && <EntryCover item={item} eager={isFirst(item)} />}
      {/* The max-width keeps room for the number at the text's right end,
          where it sits from 2xs to xs. */}
      <div
        className={cx(
          ENTRY_TEXT,
          "2xs:max-xs:max-w-[calc(100%_-_1.4*var(--number))]",
        )}
      >
        <VenueBadge
          item={item}
          className={cx(ENTRY_VENUE, "relative", item.cover && "max-2xs:hidden")}
        />
        <EntryHeading
          item={item}
          className={cx(
            "mt-1.5",
            lead
              ? "text-[clamp(1.5rem,3.6vw,1.875rem)] leading-[1.05] font-bold tracking-tighter 2xs:text-[1.875rem]"
              : "text-[clamp(1.125rem,2.5vw,1.25rem)] leading-[1.1] font-semibold tracking-[-0.035em] 2xs:text-xl",
          )}
        >
          <Accented text={item.headline} />
        </EntryHeading>
        {item.description && (
          <p className="mt-1.5 max-w-[50ch] text-sm leading-tight font-[350] tracking-[-0.02rem] text-pretty text-neutral-600 2xs:text-[15px]">
            {item.description}
          </p>
        )}
        <EntryAuthors item={item} />
        {item.award && (
          <p className="mt-1 text-[13px] leading-[1.5] font-medium text-accent [contain:inline-size]">
            <Accented text={item.award} />
          </p>
        )}
        <SunkenNumber
          number={listNumber(item)}
          bold={!lead}
          className="ml-auto block w-fit 2xs:max-xs:translate-x-full xs:translate-x-2/3"
        />
      </div>
    </li>
  );
}

// A paper in the All view: the venue badge, the paper's title, its authors
// and the venue's full name, as one block centred on the cover's height. A
// paper without a cover has its venue set large and pale in the cover's
// place, so every row keeps the same shape.
function ArchiveEntry({ item }: { item: Publication }) {
  return (
    <li
      className={cx(
        ENTRY,
        "py-4 xs:max-sm:flow-root sm:grid sm:grid-cols-[min(40%,clamp(7.5rem,28%,17rem))_minmax(0,1fr)] sm:items-center sm:gap-x-5 sm:first:pt-0",
      )}
    >
      {item.cover ? (
        <EntryCover
          item={item}
          floated
          className="sm:col-start-1 sm:row-start-1"
        />
      ) : (
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 text-[clamp(1.25rem,4.5cqi,2rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-neutral-300 max-sm:hidden"
        >
          {item.venue.abbr}
        </span>
      )}
      <div className={cx(ENTRY_TEXT, "col-start-1 row-start-1 sm:col-start-2")}>
        <VenueBadge
          item={item}
          className={cx(
            ENTRY_VENUE,
            "relative mb-1.5 sm:text-[15px]",
            item.cover && "max-2xs:hidden",
          )}
        />
        <EntryHeading
          item={item}
          className="text-[17px] leading-tight font-semibold tracking-[-0.02rem] text-pretty sm:text-balance"
        >
          {item.title}
        </EntryHeading>
        <EntryAuthors item={item} />
        <p className="mt-1 text-sm leading-tight tracking-tight text-neutral-600 max-sm:[contain:inline-size] sm:leading-snug">
          <span className="italic">{item.venue.full}</span>
          {item.award && (
            <span className="font-medium text-accent">
              {" · "}
              <Accented text={item.award} />
            </span>
          )}
        </p>
      </div>
    </li>
  );
}

export function FeaturedList() {
  return (
    <ol>
      {listOrder.map((item) => (
        <FeaturedEntry key={item.id} item={item} />
      ))}
    </ol>
  );
}

// Every paper, newest first, like the publication list of a CV.
export function ArchiveList() {
  return (
    <ol>
      {newestFirst.map((item) => (
        <ArchiveEntry key={item.id} item={item} />
      ))}
    </ol>
  );
}
