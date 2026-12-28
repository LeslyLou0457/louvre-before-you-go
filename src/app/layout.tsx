import type { Metadata, Viewport } from "next";
import { Gaegu, Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Handwriting for voice: questions, options, buttons, headlines, speech bubbles.
const gaegu = Gaegu({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-gaegu",
  display: "swap",
});

// Chinese characters in the Palace Museum's lines ("你好！", "走吧！"): Long Cang,
// a thin pen hand that sits with Gaegu (SIL OFL 1.1, fonts/LongCang-OFL.txt).
// Subset to the characters the site uses; to add one, re-run pyftsubset on
// LongCang-Regular.ttf with every Han character found in src/ and content/.
const zh = localFont({
  src: "./fonts/long-cang-subset.woff2",
  variable: "--font-zh",
  display: "swap",
  adjustFontFallback: false,
});

// Print for reading: story and branch text.
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Museum Before You Go",
  description:
    "Duolingo for art history. Five minutes a day, one small story about one museum masterpiece.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f0e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gaegu.variable} ${nunito.variable} ${zh.variable}`}>
      <body>
        <div className="mx-auto min-h-dvh w-full max-w-[640px] px-4">{children}</div>
      </body>
    </html>
  );
}
