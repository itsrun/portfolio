import type { Publication } from "../data/publications";
import cx from "../lib/cx";
import {
  cardRows,
  isFirst,
  listNumber,
  packedNumber,
  singleCards,
  type CardRow,
} from "../lib/publications";
import ExternalLink from "./external-link";
import { Accented, Authors } from "./publication-text";
import VenueBadge from "./venue-badge";
import SunkenNumber from "./sunken-number";

// The Featured view from sm up; below it a list replaces the cards (see
// publication-list.tsx).
//
// Lead cards are the large ones; regular cards sit beside them. Each card's
// width is paired with its headline size so headlines stay on one line: 36rem
// with 36px for lead cards, 22rem of text with 18px for regular ones. The
// widths are --lead-w and --text-w, set on <main> in page.tsx. Some headlines
// fit with only a few pixels to spare.

type CardSize = "lead" | "regular";

const CARD_STYLES = {
  lead: {
    // --number is the font size of the card's SunkenNumber.
    article: "w-[min(100%,var(--lead-w))] pb-6 [--number:4rem]",
    cover: "w-[98%]",
    badgeText: "text-xl",
    badgeOnCover: "bottom-1",
    headline:
      "mt-1 text-4xl font-bold tracking-tighter leading-[calc(8em/9)] whitespace-nowrap",
    details: "ml-0.25",
    description:
      "mt-2.5 max-w-[36rem] text-base font-[350] leading-tight tracking-[-0.02rem]",
    authors: "mt-2 text-sm tracking-tight",
  },
  regular: {
    article:
      "w-full pb-4 lg:w-[min(100%,var(--text-w))] lg:pb-5 [--number:2rem]",
    cover: "w-[95%]",
    badgeText: "text-xs",
    badgeOnCover: "-bottom-0.25",
    headline:
      "mt-1.5 text-lg font-semibold tracking-[-0.02rem] leading-[calc(52em/45)] whitespace-nowrap",
    details: "",
    description: "mt-1.25 text-sm font-[350] leading-tight tracking-tight",
    authors: "mt-1.75 text-xs",
  },
};

// Below lg a regular card with a cover is as wide as a lead card: its text is
// on the right at the regular text width and its cover on the left in the
// room that is left.
const SIDE_COVER = {
  article:
    "max-lg:grid max-lg:w-[min(100%,var(--lead-w))] max-lg:grid-cols-[minmax(0,1fr)_var(--text-w)] max-lg:grid-rows-[auto_1fr] max-lg:gap-x-5",
  cover: "max-lg:row-span-2 max-lg:w-full",
  headline: "max-lg:mt-0",
};

// Below lg the cards form one list in listOrder (lib/publications.ts): leads,
// then regular cards with a cover; the rest are hidden. CSS order sorts them,
// since the DOM keeps the lg rows.
function listPlacement(item: Publication) {
  if (item.feature === "lead") return "max-lg:order-1";
  return item.cover ? "max-lg:order-2" : "max-lg:hidden";
}

// The number is about 1.3em wide; the last lines of a card keep that much
// room at their right end so text never runs into it.
const NUMBER_ROOM = "pr-[calc(1.4*var(--number))]";

function PublicationCard({
  item,
  size,
  className,
}: {
  item: Publication;
  size: CardSize;
  className?: string;
}) {
  const styles = CARD_STYLES[size];
  const headlineId = `${item.id}-headline`;
  const sideCover = size === "regular" && Boolean(item.cover);

  return (
    <article
      id={item.id}
      aria-labelledby={headlineId}
      className={cx(
        "group relative min-w-0 flex-none border-b border-neutral-200",
        styles.article,
        listPlacement(item),
        sideCover && SIDE_COVER.article,
        className,
      )}
    >
      {/* The venue badge sits on the cover's lower edge, or on its own row
          without a cover. From lg an award extends it as an outlined box, or
          moves under the venue where the two do not fit on one line; below lg
          the award is a line of text under the authors instead. */}
      <div
        className={cx("relative", styles.cover, sideCover && SIDE_COVER.cover)}
      >
        {item.cover && (
          <img
            src={item.cover}
            alt={`Cover for ${item.title}`}
            className={cx(
              "block aspect-video w-full object-contain object-center grayscale group-hover:grayscale-0",
              item.textOnlyWhenPacked && "lg:hidden",
            )}
            loading={isFirst(item) ? "eager" : "lazy"}
            decoding="async"
          />
        )}
        <div
          className={cx(
            "flex w-fit max-w-full flex-wrap items-start leading-none font-semibold tracking-[-0.016em]",
            styles.badgeText,
            item.cover && cx("absolute left-0", styles.badgeOnCover),
            item.textOnlyWhenPacked && "lg:static",
          )}
        >
          <VenueBadge item={item} className="relative" />
          {item.award && (
            <span className="relative min-w-0 border border-neutral-700 bg-white px-1.5 py-1 text-black max-lg:hidden">
              <Accented text={item.award} />
            </span>
          )}
        </div>
      </div>

      <h3
        id={headlineId}
        className={cx(
          "text-headline",
          styles.headline,
          sideCover && SIDE_COVER.headline,
        )}
      >
        <Accented text={item.headline} />
      </h3>

      <div className={styles.details}>
        {item.description && (
          <p className={cx("text-pretty text-neutral-600", styles.description)}>
            {item.description}
          </p>
        )}
        <Authors
          authors={item.authors}
          className={cx(
            "truncate leading-tight text-neutral-500",
            NUMBER_ROOM,
            styles.authors,
          )}
        />
        {item.award && (
          <p
            className={cx(
              "mt-2 text-xs leading-[1.5] font-medium text-accent lg:hidden",
              NUMBER_ROOM,
            )}
          >
            <Accented text={item.award} />
          </p>
        )}
      </div>

      <SunkenNumber
        number={listNumber(item)}
        packedNumber={packedNumber(item)}
        bold={size === "regular"}
        className="absolute right-0 bottom-0"
      />
      {/* Makes the whole card a link to the paper. */}
      {item.paper && (
        <ExternalLink
          href={item.paper}
          aria-label={`Read the paper: ${item.title}`}
          className="absolute inset-0"
        />
      )}
    </article>
  );
}

// A lead card beside two stacked regular cards. The two sides end on the
// same line: the shorter side stretches to the taller one, and the regular
// cards spread apart to fill their column.
function PublicationRow({ lead, regulars, reverse }: CardRow) {
  return (
    <div
      className={cx(
        "max-lg:contents lg:grid lg:gap-x-(--gap-x)",
        reverse
          ? "lg:grid-cols-[auto_minmax(0,1fr)]"
          : "lg:grid-cols-[minmax(0,1fr)_auto]",
      )}
    >
      <PublicationCard
        item={lead}
        size="lead"
        className={cx(
          "lg:row-start-1 lg:max-w-full",
          reverse ? "lg:col-start-2 lg:justify-self-end" : "lg:col-start-1",
        )}
      />
      <div
        className={cx(
          "max-lg:contents lg:row-start-1 lg:flex lg:w-(--text-w) lg:flex-col lg:justify-between lg:gap-y-5.5",
          reverse ? "lg:col-start-1" : "lg:col-start-2",
        )}
      >
        {regulars.map((item) => (
          <PublicationCard key={item.id} item={item} size="regular" />
        ))}
      </div>
    </div>
  );
}

export default function PublicationCards() {
  return (
    // Below lg: one column of cards, which order themselves; see
    // listPlacement. From lg: the rows, then the cards that did not fill a
    // row, side by side.
    <div className="grid grid-cols-1 gap-y-8 [--gap-x:18px] [--gap-y:18px] lg:gap-y-(--gap-y) 2xl:[--gap-x:30px]">
      {cardRows.map((row) => (
        <PublicationRow key={row.lead.id} {...row} />
      ))}
      {singleCards.length > 0 && (
        <div className="max-lg:contents lg:flex lg:flex-wrap lg:items-start lg:gap-x-(--gap-x) lg:gap-y-(--gap-y)">
          {singleCards.map((item) => (
            <PublicationCard
              key={item.id}
              item={item}
              size={item.feature === "lead" ? "lead" : "regular"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
