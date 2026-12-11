import type { ReactNode } from "react";

// A link that opens in a new tab. The hover underline and focus ring for all
// links come from the body styles in layout.tsx.
export default function ExternalLink({
  href,
  children,
  underline = true,
}: {
  href: string;
  children: ReactNode;
  underline?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={underline ? "underline" : undefined}
    >
      {children}
    </a>
  );
}
