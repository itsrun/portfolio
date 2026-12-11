import type { ReactNode } from "react";
import PubViews from "../ui/pub-views";
import publications from "../../public/publications.json";

type Publication = (typeof publications)[number];
type Author = Publication["authors"][number];

// A featured paper and its position among them; the first one's image loads
// eagerly.
type Entry = { item: Publication; index: number };

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const pubKey = (item: Publication) => item.id || item.title || item.headline;

/* ---------- Text ---------- */

// Paired == markers in a headline or award delimit accent text.
const headlineParts = (headline: string) => headline.split(/==(.+?)==/);

const plainTitle = (item: Publication) =>
  item.title || headlineParts(item.headline).join("");

// The year from a venue like "UIST '25"; unpublished work sorts first.
function publicationYear(item: Publication) {
  const match = item.venue.abbr.match(/'(\d{2})$/);
  return match ? 2000 + Number(match[1]) : Infinity;
}

// Every paper, newest first. sort is stable, so papers from the same year keep
// their JSON order (which is newest first within a year).
const newestFirst = [...publications].sort(
  (a, b) => publicationYear(b) - publicationYear(a) || 0,
);

function Accented({ text }: { text: string }) {
  return headlineParts(text).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-heading-accent">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// Author names separated by commas, with my own name set apart.
function Authors({
  authors,
  className,
  selfClassName,
}: {
  authors: Author[];
  className: string;
  selfClassName: string;
}) {
  return (
    // The title shows every name on hover where the line is cut short.
    <p className={className} title={authors.map((a) => a.name).join(", ")}>
      {authors.map((author, index) => (
        <span key={author.name}>
          {index > 0 && ", "}
          {author.self ? (
            <span className={selfClassName}>{author.name}</span>
          ) : (
            author.name
          )}
        </span>
      ))}
    </p>
  );
}

/* ---------- Featured papers ---------- */

const hasCover = (item: Publication) =>
  Boolean(item.cover || item.compactCover);

const featured: Entry[] = publications
  .map((item, index) => ({ item, index }))
  .filter(({ item }) => !item.archiveOnly);
const selected = featured.filter(({ item }) => item.selected);
const others = featured.filter(({ item }) => !item.selected);

// From lg each selected paper is paired with the next two others in a row,
// and rows alternate sides: lead | regulars, then regulars | lead. Whatever
// does not fill a row is a single card.
type Row = { lead: Entry; regulars: Entry[]; reverse: boolean };
const rows: Row[] = [];
while (
  rows.length < selected.length &&
  others.length >= 2 * (rows.length + 1)
) {
  rows.push({
    lead: selected[rows.length],
    regulars: others.slice(2 * rows.length, 2 * rows.length + 2),
    reverse: rows.length % 2 === 1,
  });
}
const singles = [
  ...selected.slice(rows.length),
  ...others.slice(2 * rows.length),
];

// The order the papers read in from lg: each row left to right, then the
// single cards.
const packedOrder = [
  ...rows.flatMap(({ lead, regulars, reverse }) =>
    reverse ? [...regulars, lead] : [lead, ...regulars],
  ),
  ...singles,
];

// Below lg the papers are one list: selected papers first, then the others
// that have a cover. The rest are left out there; the All view still lists
// them.
const listOrder = [...selected, ...others.filter(({ item }) => hasCover(item))];

// A paper's number in one of those orders, counting from 1.
const placeIn = (order: Entry[], item: Publication) =>
  order.findIndex((entry) => entry.item === item) + 1;

/* ---------- Featured cards ---------- */

// Cards are shown from sm up; below it a list replaces them (see PubViews).
// Lead cards are the large selected papers; regular cards sit beside them.
// A card shows its image only when the paper has one. Each card's width is
// paired with its headline size so headlines stay on one line: 36rem with
// 36px for lead cards, 22rem of text with 18px for regular ones. The widths
// are --lead-w and --text-w, set on <main> in page.tsx. Some headlines fit
// with only a few pixels to spare.
const CARD_STYLES = {
  lead: {
    article: "w-[min(100%,var(--lead-w))] pb-6",
    // Inside a row, the lead card gives up width to the regular column.
    nested: "max-w-full",
    cover: "w-[98%]",
    badgeText: "text-xl",
    badgeOnCover: "bottom-1",
    // The same, for a cover shown only below lg (see compactCover).
    badgeOnCompactCover: "max-lg:absolute max-lg:left-0 max-lg:bottom-1",
    headline:
      "mt-1 text-4xl font-bold tracking-tighter leading-[calc(8em/9)] whitespace-nowrap",
    details: "ml-0.25",
    description:
      "mt-2.5 max-w-[36rem] text-base font-[350] leading-tight tracking-[-0.02rem]",
    authors: "mt-2 text-sm tracking-tight",
    // Font size of the number sunk into the divider; see SunkenNumber.
    number: "[--number:4rem]",
  },
  regular: {
    article: "w-full pb-4 lg:w-[min(100%,var(--text-w))] lg:pb-5",
    nested: "",
    cover: "w-[95%]",
    badgeText: "text-xs",
    badgeOnCover: "-bottom-0.25",
    badgeOnCompactCover: "max-lg:absolute max-lg:left-0 max-lg:-bottom-0.25",
    headline:
      "mt-1.5 text-lg font-semibold tracking-[-0.02rem] leading-[calc(52em/45)] whitespace-nowrap",
    details: "",
    description: "mt-1.25 text-sm font-[350] leading-tight tracking-tight",
    authors: "mt-1.75 text-xs",
    number: "[--number:2rem]",
  },
};

type CardSize = keyof typeof CARD_STYLES;

// Below lg the cards form one list in listOrder. CSS order sorts them, since
// the DOM keeps the lg rows.
const LIST_PLACEMENT = {
  lead: "max-lg:order-1",
  withCover: "max-lg:order-2",
  withoutCover: "max-lg:hidden",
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

type CardProps = Entry & {
  size: CardSize;
  // Cards inside a PublicationRow are laid out by the row, not by Packery.
  nested?: boolean;
  className?: string;
};

// The number is about 1.3em wide; the last lines of a card keep that much
// room at their right end so text never runs into it.
const NUMBER_ROOM = "pr-[calc(1.4*var(--number))]";
const VENUE_BADGE = "shrink-0 bg-neutral-700 px-1.5 py-1.25 whitespace-nowrap text-white";

// Makes the whole card a link to the paper. Hovering the card or focusing the
// link raises its number (see SunkenNumber).
function PaperLink({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read the paper: ${title}`}
      className="absolute inset-0 cursor-pointer"
    ></a>
  );
}

const twoDigits = (number: number) => String(number).padStart(2, "0");

// The card's number, large and pale, sunk into the divider at the card's
// lower right corner, with an arrow hidden under the divider below it. When
// the card is hovered or its link focused, the two roll up together like a
// slot: the number leaves through the top and the arrow rises out of the
// divider to stand on it. The number's line is as tall as Inter's digits
// (0.72em), and so is the arrow. The window clips at the divider and 0.1em
// above the digits, enough for their round tops; it is an overflow clip, not
// a clip-path, so the hidden arrow does not make the page taller. The arrow is drawn, not
// typed: browsers pick different glyphs for the ↗ character. A card's place
// in the packed rows (from lg) differs from its place in the single list
// below lg, so it carries both numbers and shows one.
function SunkenNumber({
  number,
  wideNumber,
  size,
  className = "absolute right-0 bottom-0",
}: {
  number: number;
  wideNumber?: number;
  size: CardSize;
  className?: string;
}) {
  const regular = size === "regular";

  return (
    <span
      aria-hidden="true"
      className={cx(
        "pointer-events-none h-[0.82em] overflow-hidden pt-[0.1em] text-(length:--number) leading-[0.72] font-bold tracking-tighter",
        className,
      )}
    >
      {/* At rest the number sits 0.17em (about a quarter of its height)
          below the divider. Hovered, the column moves up by the number's
          height, the 0.15em gap and 0.09em more, so the arrow stands that
          far above the divider and the number is out of the window. */}
      <span className="flex translate-y-[0.17em] flex-col items-end gap-[0.15em] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out group-hover:-translate-y-[0.96em] group-has-[a:focus-visible]:-translate-y-[0.96em]">
        <span className="text-neutral-300">
          {wideNumber === undefined ? (
            twoDigits(number)
          ) : (
            <>
              <span className="max-lg:hidden">{twoDigits(wideNumber)}</span>
              <span className="lg:hidden">{twoDigits(number)}</span>
            </>
          )}
        </span>
        <svg
          viewBox={regular ? "4.25 4.25 16 16" : "4.65 4.65 15.2 15.2"}
          fill="none"
          stroke="currentColor"
          strokeWidth={regular ? 3.5 : 2.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="block size-[0.72em] text-heading-accent"
        >
          <path d="M7.5 17 18.5 6M9.5 6h9v9" />
        </svg>
      </span>
    </span>
  );
}

function PublicationCard({
  item,
  index,
  size,
  nested = false,
  className,
}: CardProps) {
  const styles = CARD_STYLES[size];
  const headlineId = `publication-headline-${index}`;
  // compactCover is a cover shown only below lg, for a paper that has none in
  // the lg layout.
  const cover = item.cover || item.compactCover;
  const compactOnly = !item.cover && Boolean(item.compactCover);
  const sideCover = size === "regular" && Boolean(cover);
  const placement =
    size === "lead"
      ? LIST_PLACEMENT.lead
      : cover
        ? LIST_PLACEMENT.withCover
        : LIST_PLACEMENT.withoutCover;

  return (
    <article
      id={item.id}
      aria-labelledby={headlineId}
      data-packery-item={nested ? undefined : ""}
      className={cx(
        "group relative min-w-0 flex-none border-b border-neutral-200",
        styles.article,
        styles.number,
        placement,
        sideCover && SIDE_COVER.article,
        nested && styles.nested,
        className,
      )}
    >
      {/* The venue badge sits on the image's lower edge, or on its own row
          without an image. From lg an award extends it as an outlined box, or
          moves under the venue where the two do not fit on one line; below lg
          the award is a line of text under the authors instead. */}
      <div
        className={cx("relative", styles.cover, sideCover && SIDE_COVER.cover)}
      >
        {cover && (
          <img
            src={cover}
            alt={`Cover for ${plainTitle(item)}`}
            className={cx(
              "block aspect-video w-full object-contain object-center grayscale group-hover:grayscale-0",
              compactOnly && "lg:hidden",
            )}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        )}
        <div
          className={cx(
            "flex w-fit max-w-full flex-wrap items-start leading-none font-semibold tracking-[-0.016em]",
            styles.badgeText,
            item.cover && cx("absolute left-0", styles.badgeOnCover),
            compactOnly && styles.badgeOnCompactCover,
          )}
        >
          <span className={VENUE_BADGE}>
            {item.venue.abbr}
          </span>
          {item.award && (
            <span className="min-w-0 border border-neutral-700 bg-white px-1.5 py-1 text-black max-lg:hidden">
              <Accented text={item.award} />
            </span>
          )}
        </div>
      </div>

      <h3
        id={headlineId}
        className={cx(
          "text-[#3a3a3a]",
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
          selfClassName="text-neutral-900 underline underline-offset-[2px]"
        />
        {item.award && (
          <p
            className={cx(
              "mt-2 text-xs leading-[1.5] font-medium text-heading-accent lg:hidden",
              NUMBER_ROOM,
            )}
          >
            <Accented text={item.award} />
          </p>
        )}
      </div>

      <SunkenNumber
        number={placeIn(listOrder, item)}
        wideNumber={placeIn(packedOrder, item)}
        size={size}
      />
      {item.paper && <PaperLink href={item.paper} title={plainTitle(item)} />}
    </article>
  );
}

/* ---------- Featured layout ---------- */

// One Packery item holding a lead card beside two stacked regular cards.
// Below lg the row and its regular column are display: contents, so their
// cards join the grid's single list (see LIST_PLACEMENT).
function PublicationRow({ lead, regulars, reverse }: Row) {
  return (
    <div
      data-packery-item
      className={cx(
        "w-full max-lg:contents lg:grid lg:items-start lg:gap-x-(--gap-x)",
        reverse
          ? "lg:grid-cols-[auto_minmax(0,1fr)]"
          : "lg:grid-cols-[minmax(0,1fr)_auto]",
      )}
    >
      <PublicationCard
        {...lead}
        size="lead"
        nested
        className={
          reverse
            ? "lg:col-start-2 lg:row-start-1 lg:justify-self-end"
            : "lg:col-start-1 lg:row-start-1"
        }
      />
      <div
        className={cx(
          "flex flex-col gap-[22px] max-lg:contents lg:w-(--text-w)",
          reverse
            ? "lg:col-start-1 lg:row-start-1"
            : "lg:col-start-2 lg:row-start-1",
        )}
      >
        {regulars.map((entry) => (
          <PublicationCard
            key={pubKey(entry.item)}
            {...entry}
            size="regular"
            nested
          />
        ))}
      </div>
    </div>
  );
}

// The featured papers as cards: the rows, then the single cards, which
// Packery packs around them.
function FeaturedCards() {
  return (
    <>
      {rows.map((row) => (
        <PublicationRow key={pubKey(row.lead.item)} {...row} />
      ))}
      {singles.map((entry) => (
        <PublicationCard
          key={pubKey(entry.item)}
          {...entry}
          size={entry.item.selected ? "lead" : "regular"}
        />
      ))}
    </>
  );
}

/* ---------- Lists ---------- */

const LIST_ROW = "group relative border-b border-neutral-200 max-sm:isolate";
const LIST_VENUE = cx(
  VENUE_BADGE,
  "inline-block text-sm leading-none font-semibold tracking-[-0.016em]",
);
const LIST_ARROW = "max-sm:[--number:1.75rem]";
const LIST_TEXT = "min-w-0 max-sm:w-fit max-sm:max-w-full";
// Keeps room for the number at the text's right end, where it sits from 2xs to xs.
const LIST_TEXT_NUMBER_ROOM = "2xs:max-xs:max-w-[calc(100%_-_1.4*var(--number))]";
const LIST_NUMBER_POSITION = "ml-auto block w-fit 2xs:max-xs:translate-x-full xs:max-sm:translate-x-2/3";

// From xs to sm the cover sits behind the text on the right, unless floated:
// then it is a real image on the right that the text wraps around.
function RowCover({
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
        src={item.cover || item.compactCover}
        alt={`Cover for ${plainTitle(item)}`}
        className={cx(
          "block aspect-video w-full object-contain object-center grayscale 2xs:max-xs:hidden sm:group-hover:grayscale-0",
          floated
            ? "xs:max-sm:float-right xs:max-sm:ml-4 xs:max-sm:w-[min(40%,14rem)] xs:max-sm:object-right"
            : `
              xs:max-sm:pointer-events-none xs:max-sm:absolute xs:max-sm:top-1/2 xs:max-sm:right-0 xs:max-sm:-z-10
              xs:max-sm:max-h-[calc(100%_-_2rem)] xs:max-sm:w-[min(40%,14rem)] xs:max-sm:-translate-y-1/2
              xs:max-sm:object-right
            `,
          className,
        )}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <span className={cx(LIST_VENUE, "absolute bottom-1 left-0 2xs:hidden")}>
        {item.venue.abbr}
      </span>
    </div>
  );
}

// The entry's heading. Its link covers the whole row.
function RowHeading({
  item,
  className,
  children,
}: {
  item: Publication;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h3 className={cx("text-[#3a3a3a]", className)}>
      {item.paper ? (
        <a
          href={item.paper}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 max-sm:hover:no-underline!"
        >
          {children}
        </a>
      ) : (
        children
      )}
    </h3>
  );
}

function RowAuthors({ item }: { item: Publication }) {
  return (
    <Authors
      authors={item.authors}
      className="mt-1.5 min-w-0 text-[13px] leading-tight text-neutral-600 max-sm:tracking-tight max-sm:[contain:inline-size] sm:truncate sm:text-neutral-500"
      selfClassName="text-neutral-900 underline underline-offset-[2px]"
    />
  );
}

function FeaturedRow({ item, index }: Entry) {
  const cover = hasCover(item);
  const lead = item.selected;

  return (
    <li className={cx(LIST_ROW, LIST_ARROW, "pt-4 xs:pt-5", cover && "xs:max-sm:publication-glass")}>
      {cover && <RowCover item={item} eager={index === 0} />}
      <div className={cx(LIST_TEXT, LIST_TEXT_NUMBER_ROOM)}>
        <p className={cx(LIST_VENUE, cover && "max-2xs:hidden")}>{item.venue.abbr}</p>
        <RowHeading
          item={item}
          className={cx(
            "mt-1.5",
            lead
              ? "text-[clamp(1.5rem,3.6vw,1.875rem)] leading-[1.05] font-bold tracking-tighter 2xs:max-sm:text-[1.875rem]"
              : "text-[clamp(1.125rem,2.5vw,1.25rem)] leading-[1.1] font-semibold tracking-[-0.035em] 2xs:max-sm:text-xl",
          )}
        >
          <Accented text={item.headline} />
        </RowHeading>
        {item.description && (
          <p className="mt-1.5 max-w-[50ch] text-sm leading-tight font-[350] tracking-[-0.02rem] text-pretty text-neutral-600 2xs:text-[15px]">
            {item.description}
          </p>
        )}
        <RowAuthors item={item} />
        {item.award && (
          <p className="mt-1 text-[13px] leading-[1.5] font-medium text-heading-accent max-sm:[contain:inline-size]">
            <Accented text={item.award} />
          </p>
        )}
        <SunkenNumber
          number={placeIn(listOrder, item)}
          size={lead ? "lead" : "regular"}
          className={LIST_NUMBER_POSITION}
        />
      </div>
    </li>
  );
}

// A paper in the All view: the venue badge, the paper's title, its authors
// and the venue's full name, as one block centred on the cover's height. A
// paper without a cover has its venue set large and pale in the cover's
// place, so every row keeps the same shape.
function ArchiveRow({ item }: { item: Publication }) {
  const cover = hasCover(item);

  return (
    <li
      className={cx(
        LIST_ROW,
        "py-4 xs:max-sm:flow-root sm:grid sm:grid-cols-[min(40%,clamp(7.5rem,28%,17rem))_minmax(0,1fr)] sm:items-center sm:gap-x-5 sm:first:pt-0",
      )}
    >
      {cover ? (
        <RowCover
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
      <div className={cx(LIST_TEXT, "col-start-1 row-start-1 sm:col-start-2")}>
        <span className={cx(LIST_VENUE, "mb-1.5 sm:text-[15px]", cover && "max-2xs:hidden")}>
          {item.venue.abbr}
        </span>
        <RowHeading
          item={item}
          className="text-[17px] leading-tight font-semibold tracking-[-0.02rem] text-pretty sm:text-balance"
        >
          {plainTitle(item)}
        </RowHeading>
        <RowAuthors item={item} />
        <p className="mt-1 text-sm leading-tight tracking-tight text-neutral-600 max-sm:[contain:inline-size] sm:leading-snug">
          <span className="italic">{item.venue.full}</span>
          {item.award && (
            <span className="font-medium text-heading-accent">
              {" · "}
              <Accented text={item.award} />
            </span>
          )}
        </p>
      </div>
    </li>
  );
}

export default function Publications() {
  return (
    // tabIndex lets the "Skip to publications" link move focus here.
    <section
      id="pub"
      aria-label="Publications"
      tabIndex={-1}
      className="min-w-0 cursor-default focus-visible:outline-1 focus-visible:outline-offset-[5px] focus-visible:outline-[#161616]"
    >
      <PubViews
        featured={<FeaturedCards />}
        featuredList={
          <ol>
            {listOrder.map((entry) => (
              <FeaturedRow key={pubKey(entry.item)} {...entry} />
            ))}
          </ol>
        }
        all={
          // Every paper, newest first, like the publication list of a CV.
          <ol>
            {newestFirst.map((item) => (
              <ArchiveRow key={pubKey(item)} item={item} />
            ))}
          </ol>
        }
      />
    </section>
  );
}
