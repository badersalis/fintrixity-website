import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SITE_URL } from "@/data/fixture";
import { LogoDefs } from "@/components/ui/Logo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });

const title = "FINTRIXITY: see where your money moves (concept)";
const description =
  "FINTRIXITY is a fictional financial-analytics concept: one live view of cash, burn and runway. Designed & built by bader.salis. All data is demo data.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", title, description, url: "./", siteName: "FINTRIXITY (concept)", images: [{ url: "og.png", width: 1200, height: 630, alt: "FINTRIXITY concept: a glowing ring casting light onto a finance dashboard" }] },
  twitter: { card: "summary_large_image", title, description, images: ["og.png"] },
  robots: { index: true, follow: true },
  authors: [{ name: "bader.salis", url: "https://www.behance.net/theawesomebss" }],
};

export const viewport: Viewport = { themeColor: "#07070A", colorScheme: "dark" };

// Constant bootstrap: marks JS as available (enables reveal styles) and enables capture mode for screenshots.
const boot = "document.documentElement.classList.add('js');if(/capture/.test(location.search+location.hash))document.documentElement.classList.add('capture')";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <LogoDefs />
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
