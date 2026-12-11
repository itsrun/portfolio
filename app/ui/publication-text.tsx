import type { Author } from "../data/publications";

// Text in which paired == markers delimit accent text.
export function Accented({ text }: { text: string }) {
  return text.split(/==(.+?)==/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-accent">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// Author names separated by commas, with my own name underlined.
export function Authors({
  authors,
  className,
}: {
  authors: Author[];
  className: string;
}) {
  return (
    // The title shows every name on hover where the line is cut short.
    <p className={className} title={authors.map((a) => a.name).join(", ")}>
      {authors.map((author, index) => (
        <span key={author.name}>
          {index > 0 && ", "}
          {author.self ? (
            <span className="text-neutral-900 underline underline-offset-[2px]">
              {author.name}
            </span>
          ) : (
            author.name
          )}
        </span>
      ))}
    </p>
  );
}

// The dark box holding a venue's short name. Add the text size.
export const VENUE_BADGE =
  "shrink-0 bg-neutral-700 px-1.5 py-1.25 whitespace-nowrap text-white";
