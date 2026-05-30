import type { Metadata, Viewport } from "next";
import { Bangers, Caveat, Pacifico, Press_Start_2P } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const bangers = Bangers({ weight: "400", subsets: ["latin"], variable: "--font-bangers" });
const caveat = Caveat({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-caveat" });
const pacifico = Pacifico({ weight: "400", subsets: ["latin"], variable: "--font-pacifico" });
const press = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press" });

export const metadata: Metadata = {
  title: "RAKSHUU — Legendary Chaos Zone",
  description: "A love letter disguised as a meme page. For Rakshuu only. 💛",
  appleWebApp: {
    capable: true,
    title: "Rakshuu 💛",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FF6B6B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bangers.variable} ${caveat.variable} ${pacifico.variable} ${press.variable}`}>
      <body className="antialiased">
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
