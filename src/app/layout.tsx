import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

const flux = localFont({ src: "../fonts/FluxVF.woff2", variable: "--font-flux", display: "swap" });
const inter = localFont({
  src: "../fonts/inter-latin-opsz-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({ src: "../fonts/dm-mono-latin-500-normal.woff2", variable: "--font-mono", weight: "500", display: "swap" });
const hand = localFont({ src: "../fonts/just-me-again-down-here-latin-400-normal.woff2", variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName}, ${site.role.toLowerCase()}`, template: `%s | ${site.fullName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.fullName, description: site.description },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111212" },
  ],
};

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${flux.variable} ${inter.variable} ${mono.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="btn btn-solid skip" href="#main">Skip to content</a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
