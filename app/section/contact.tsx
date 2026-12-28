import Arrow from "../ui/arrow";

const links = [
  { label: "Email", href: "mailto:runhuang@usc.edu" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=v9vsJ64AAAAJ&hl=en",
  },
  { label: "Curriculum Vitae", href: "/cv.pdf" },
];

// The contact links. From sm they are a ruled list as wide as the bio, with
// the arrows at its right edge. Below sm they are plain links: on one line
// where they fit, otherwise one per line (see the grid in bio.tsx for where
// the block goes).
export default function Contact() {
  return (
    <nav
      aria-label="Contact and external profiles"
      className="
        text-[11px] leading-[1.4]
        max-sm:@container max-sm:font-medium
        max-3xs:col-span-2 max-3xs:row-start-5
        3xs:max-sm:row-start-4 3xs:max-2xs:col-start-2
        xs:max-sm:text-xs
        sm:mt-4 sm:w-72 sm:text-[13px]
      "
    >
      {/* On one line the links need about 24 times their font size,
          including both gaps. */}
      <ul
        className="
          flex flex-col items-start gap-x-[1em]
          max-3xs:flex-row 2xs:max-sm:@min-[23.75em]:flex-row
          sm:items-stretch sm:border-t sm:border-neutral-200
        "
      >
        {links.map(({ label, href }) => (
          <li key={label} className="sm:border-b sm:border-neutral-200">
            <a
              href={href}
              // Email opens the mail app; the others open in a new tab.
              {...(!href.startsWith("mailto:") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="
                block max-3xs:py-1.5 3xs:max-2xs:py-0.5 2xs:max-sm:py-1.5
                sm:flex sm:items-baseline sm:justify-between sm:py-2
              "
            >
              {label}
              <Arrow className="ml-[0.3em] inline-block size-[0.72em] align-baseline text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
