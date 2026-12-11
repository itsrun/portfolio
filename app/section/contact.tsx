import ExternalLink from "../ui/external-link";

const links = [
  { label: "Email", href: "mailto:runhuang@usc.edu" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=v9vsJ64AAAAJ&hl=en",
  },
  { label: "Curriculum Vitae", href: "/cv.pdf" },
];

// The arrow is drawn, not typed: browsers pick different glyphs for the ↗
// character. It stands on the baseline at Inter's cap height (0.72em).
export default function Contact() {
  return (
    <nav
      className="
        text-[11px] leading-[1.4] xs:max-sm:text-xs
        max-sm:@container 3xs:max-sm:row-start-4 3xs:max-2xs:col-start-2 max-3xs:col-span-2 max-3xs:row-start-5 max-sm:font-medium max-3xs:[&_a]:py-1.5 3xs:max-2xs:[&_a]:py-0.5 2xs:max-sm:[&_a]:py-1.5 sm:mt-4
      "
      aria-label="Contact and external profiles"
    >
      {/* The row needs about 24 times the link font size, including both gaps. */}
      <div className="flex flex-col items-start max-3xs:flex-row gap-x-[1em] 2xs:max-sm:@min-[23.75em]:flex-row sm:gap-2.75">
        {links.map(({ label, href }) => (
          <ExternalLink key={label} href={href} underline={false}>
            {label}
            <svg
              viewBox="4.25 4.25 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="ml-[0.3em] inline-block size-[0.72em] align-baseline text-heading-accent"
            >
              <path d="M7.5 17 18.5 6M9.5 6h9v9" />
            </svg>
          </ExternalLink>
        ))}
      </div>
    </nav>
  );
}
