// An arrow pointing up and to the right. It is drawn, not typed: browsers
// pick different glyphs for the ↗ character. Size it with className; 0.72em
// makes it as tall as Inter's capitals and digits.
export default function Arrow({
  className,
  strokeWidth = 2.25,
  // A larger box leaves more room around the arrow, which heavier strokes
  // need.
  viewBox = "4.25 4.25 16 16",
}: {
  className?: string;
  strokeWidth?: number;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 17 18.5 6M9.5 6h9v9" />
    </svg>
  );
}
