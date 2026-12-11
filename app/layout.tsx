import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Run Huang",
  description:
    "Run Huang is a CS Ph.D. student at University of Southern California. His research focuses on Human-AI collaboration. He earned his Bachelor's degree from Fudan University.",
  authors: [{ name: "Run Huang" }],
};

// The md, lg and xl breakpoints in pixels. They must match globals.css.
const MD = 972;
const LG = 1200;
const XL = 1345;

// The page is scaled to the window in two ranges (see <main> in page.tsx and
// the breakpoints in globals.css): from sm, toward md; and from lg, toward xl.
// --page-zoom is the width available to the page over the width the layout
// needs at full size (md or xl), so it reaches 1 just as the layout fits.
//
// Which layout applies depends on the window's width with its scrollbar
// (innerWidth), as media queries do. The width available is the root
// element's own width, without the scrollbar; where scrollbars take up room (Windows, Linux,
// and macOS with a mouse) it is about 15px less, and the layout stays
// slightly scaled a little past md and xl.
//
// Set before the first paint, on every resize, and when a scrollbar appears
// or goes (which changes the root's width without a resize event).
const pageZoomScript = `(() => {
  const root = document.documentElement;
  const update = () => {
    const fullWidth = innerWidth >= ${LG} ? ${XL} : ${MD};
    root.style.setProperty("--page-zoom", String(Math.min(1, root.getBoundingClientRect().width / fullWidth)));
  };
  update();
  addEventListener("resize", update);
  new ResizeObserver(update).observe(root);
})();`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    // pageZoomScript sets a style on <html> before React hydrates.
    // scrollbar-gutter keeps the page's width the same whether or not it
    // scrolls, so the scale does not change when a scrollbar appears.
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth scroll-pt-8 [scrollbar-gutter:stable] bg-white text-ink scheme-light motion-reduce:scroll-auto"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: pageZoomScript }} />
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "db45a1317af24187b1f85d7450e8c149"}'
        />
      </head>
      {/* A flex column at least as tall as the window centers the page
          vertically when it is shorter than the window. */}
      <body
        className={`${inter.className} flex min-h-dvh flex-col justify-center antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
