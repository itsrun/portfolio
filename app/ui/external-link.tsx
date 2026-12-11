import type { ComponentProps } from "react";

// A link that opens in a new tab. The hover underline and focus ring for all
// links come from globals.css.
export default function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
