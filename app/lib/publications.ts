import { publications, type Publication } from "../data/publications";

/* ---------- The All view ---------- */

// The year from a venue like "UIST '25"; undated work counts as the newest.
function publicationYear(item: Publication) {
  const match = item.venue.abbr.match(/'(\d{2})$/);
  return match ? 2000 + Number(match[1]) : Infinity;
}

// Every paper, newest first. sort is stable, so papers from the same year
// keep the order they have in the data. (Two undated papers subtract to NaN,
// which || turns into "same year".)
export const newestFirst = [...publications].sort(
  (a, b) => publicationYear(b) - publicationYear(a) || 0,
);

/* ---------- The Featured view ---------- */

const leads = publications.filter((item) => item.feature === "lead");
const regulars = publications.filter((item) => item.feature === "regular");

// From lg each lead paper is paired with the next two regular ones in a row,
// and rows alternate sides: lead | regulars, then regulars | lead. Whatever
// does not fill a row is a single card below the rows.
export type CardRow = {
  lead: Publication;
  regulars: Publication[];
  reverse: boolean;
};

const rowCount = Math.min(leads.length, Math.floor(regulars.length / 2));

export const cardRows: CardRow[] = leads.slice(0, rowCount).map((lead, i) => ({
  lead,
  regulars: regulars.slice(2 * i, 2 * i + 2),
  reverse: i % 2 === 1,
}));

export const singleCards = [
  ...leads.slice(rowCount),
  ...regulars.slice(2 * rowCount),
];

// The order the papers read in from lg: each row left to right, then the
// single cards.
const packedOrder = [
  ...cardRows.flatMap(({ lead, regulars, reverse }) =>
    reverse ? [...regulars, lead] : [lead, ...regulars],
  ),
  ...singleCards,
];

// Below lg the papers are one list: leads first, then the regular ones that
// have a cover. The rest are left out there; the All view still lists them.
export const listOrder = [...leads, ...regulars.filter((item) => item.cover)];

// A paper's number in each of those orders, counting from 1.
export const packedNumber = (item: Publication) =>
  packedOrder.indexOf(item) + 1;
export const listNumber = (item: Publication) => listOrder.indexOf(item) + 1;

// The first paper's cover is at the top of the page, so it loads eagerly.
export const isFirst = (item: Publication) => item === listOrder[0];
