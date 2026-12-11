import type { Metadata } from "next";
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
  icons: {
    icon: "/favicon.webp",
  },
  authors: [{ name: "Run Huang" }],
};

// The page is scaled to the window in two ranges (see <main> in page.tsx and
// the breakpoints in globals.css): sm to md and lg to xl. --page-zoom is the
// window's width over the width the layout needs at full size (md or xl), so
// it reaches 1 just as the layout fits. Set before the first paint and on
// every resize.
const pageZoomScript = `(() => {
  const root = document.documentElement;
  const update = () => {
    const fullWidth = innerWidth >= 1200 ? 1345 : 972;
    root.style.setProperty("--page-zoom", String(Math.min(1, innerWidth / fullWidth)));
  };
  update();
  addEventListener("resize", update);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // pageZoomScript sets a style on <html> before React hydrates.
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth scroll-pt-[32px] bg-white text-[#161616] scheme-light motion-reduce:scroll-auto"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: pageZoomScript }} />
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "db45a1317af24187b1f85d7450e8c149"}'
        ></Script>
      </head>
      {/* A flex column at least as tall as the window centers the page
          vertically when it is shorter than the window. */}
      <body
        className={`${inter.className} m-0 flex min-h-dvh flex-col justify-center text-left antialiased selection:bg-[#161616] selection:text-white [&_a]:decoration-1 [&_a]:underline-offset-[3px] [&_a:hover]:underline [&_a:focus-visible]:outline-1 [&_a:focus-visible]:outline-offset-[5px] [&_a:focus-visible]:outline-[#161616]`}
      >
        {children}
      </body>
    </html>
  );
}
