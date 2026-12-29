import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { myPhotos } from "@/components/home/photos";
import { Nav } from "@/components/Nav";
import { Cursor } from "@/components/home/Cursor";
import { Arrivals } from "@/components/motion/Arrivals";
import { PageTurn } from "@/components/motion/PageTurn";
import { ToTop } from "@/components/motion/ToTop";
import { Preloader } from "@/components/preloader/Preloader";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { nav, site } from "@/content/site";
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
  // The home page has the first title. Every other page gives its own name: "About Me | Mishthi Negi".
  title: { default: `${site.fullName} | ${site.tagline}`, template: `%s | ${site.fullName}` },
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

// Also before first paint: the loading screen (components/preloader) shows on the first visit and after a refresh, and at no other time.
// A refresh starts the site over: whatever page it happens on, the loading screen leads to the top of the home page. The page that was
// refreshed is covered by the same screen, waiting at 0, until the home page takes over. On the home page itself the browser
// jumps back to where you were, twice, so it is held at the top until it has loaded, or until someone scrolls. To let a refresh stay on its page, delete the "moved" line.
const loadingScript = `(function(d){
var seen,again,calm=matchMedia("(prefers-reduced-motion: reduce)").matches,n=performance.getEntriesByType("navigation")[0],reload=!!n&&n.type==="reload";
try{seen=localStorage.getItem("visited");localStorage.setItem("visited","1");again=sessionStorage.getItem("restart");sessionStorage.removeItem("restart")}catch(e){}
var moved=reload&&location.pathname!=="/";
if(moved){try{sessionStorage.setItem("restart","1")}catch(e){}if(!calm)d.dataset.loading="hold";location.replace("/");return}
if(reload){
var top=function(){if(scrollY>0)scrollTo({top:0,behavior:"instant"})},free=function(){removeEventListener("scroll",top)};
addEventListener("scroll",top);addEventListener("load",function(){setTimeout(free,500)});
["wheel","touchstart","keydown","pointerdown"].forEach(function(e){addEventListener(e,function(){if(!d.dataset.loading)free()},{passive:true})})}
if(seen&&!reload&&!again||calm)return;
d.dataset.loading=document.hidden?"hold":"on";
document.addEventListener("visibilitychange",function(){if(d.dataset.loading==="hold")d.dataset.loading="on"})
})(document.documentElement)`;

// The pages in the order of the navigation bar, case studies after the list of projects.
const stops = nav.flatMap((n) => [
  { path: n.href, accent: n.accent },
  ...(n.href === "/projects" ? projects.map((p) => ({ path: `/projects/${p.slug}`, accent: p.accent })) : []),
]);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${flux.variable} ${inter.variable} ${mono.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${loadingScript}` }} />
      </head>
      <body>
        <a className="btn btn-solid skip" href="#main">Skip to content</a>
        <Nav me={myPhotos().nav} />
        {children}
        <Cursor label={home.cursorLabel} />
        <Arrivals />
        <ToTop />
        <PageTurn stops={stops} />
        <Preloader />
      </body>
    </html>
  );
}
