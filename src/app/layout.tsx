import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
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
    default: "hakimarzuq — Creative Developer | Game Dev & 3D Interactive Web",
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
  themeColor: "#f6f6f4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans selection:bg-ink selection:text-canvas">
        {children}
      </body>
    </html>
  );
}
