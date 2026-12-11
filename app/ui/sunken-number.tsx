import cx from "../lib/cx";
import Arrow from "./arrow";

const twoDigits = (number: number) => String(number).padStart(2, "0");

// A paper's number, large and pale, sunk into the divider at the lower right
// corner of its card or list entry, with an arrow hidden under the divider
// below it. When the paper (a .group) is hovered or its link focused, the two
// roll up together like a slot: the number leaves through the top and the
// arrow rises out of the divider to stand on it.
//
// The font size comes from --number, set by the paper. The number's line is
// as tall as Inter's digits (0.72em), and so is the arrow. The window clips
// at the divider and 0.1em above the digits, enough for their round tops; it
// is an overflow clip, not a clip-path, so the hidden arrow does not make the
// page taller.
export default function SunkenNumber({
  number,
  packedNumber,
  bold,
  className,
}: {
  number: number;
  // A card's place in the packed rows (from lg) differs from its place in
  // the single list below lg, so it carries both numbers and shows one.
  packedNumber?: number;
  // Regular cards have smaller numbers, whose arrows need a heavier stroke.
  bold: boolean;
  // Where the number sits.
  className: string;
}) {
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
      <span className="flex translate-y-[0.17em] flex-col items-end gap-[0.15em] group-hover:-translate-y-[0.96em] group-has-[a:focus-visible]:-translate-y-[0.96em] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out">
        <span className="text-neutral-300">
          {packedNumber === undefined ? (
            twoDigits(number)
          ) : (
            <>
              <span className="max-lg:hidden">{twoDigits(packedNumber)}</span>
              <span className="lg:hidden">{twoDigits(number)}</span>
            </>
          )}
        </span>
        <Arrow
          className="block size-[0.72em] text-accent"
          strokeWidth={bold ? 3.5 : 2.7}
          viewBox={bold ? undefined : "4.65 4.65 15.2 15.2"}
        />
      </span>
    </span>
  );
}
