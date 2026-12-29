import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "hakimarzuq",
    template: "%s | hakimarzuq",
  },
  description:
    "Personal interactive 3D portfolio of Adli Hakimarzuq Sabekti (hakimarzuq) — Creative Developer specializing in Game Development (Unity, Unreal Engine 5, Blender) and 2D/3D Interactive Web Engineering (Next.js, Three.js, React Three Fiber).",
  keywords: [
    "hakimarzuq",
    "Adli Hakimarzuq Sabekti",
    "Creative Developer",
    "Game Developer",
    "Unity Developer",
    "Unreal Engine 5",
    "Blender 3D",
    "React Three Fiber",
    "Three.js",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Adli Hakimarzuq Sabekti", url: SITE_URL }],
  creator: "hakimarzuq",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "hakimarzuq",
    title: "hakimarzuq — Playable Worlds & Interactive 2D/3D Web",
    description:
      "Game Developer & Interactive Web Engineer specializing in Unity, Blender, and Next.js.",
    images: [
      {
        url: "/images/portfolio/00-cover-wide.webp",
        width: 2240,
        height: 960,
        alt: "hakimarzuq — Interactive 3D Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "hakimarzuq — Creative Developer",
    description:
      "Playable worlds & interactive 2D/3D web experiences.",
    images: ["/images/portfolio/00-cover-wide.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e11" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

// Runs synchronously before first paint so returning dark-mode visitors never see a white flash.
// First-time visitors cleanly default to Porcelain Light Mode.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("hakimarzuq-theme");if(t==="dark"){var r=document.documentElement;r.classList.add("dark");r.style.colorScheme="dark";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans selection:bg-ink selection:text-canvas transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
