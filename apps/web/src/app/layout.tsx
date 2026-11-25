import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Big_Shoulders, Geist_Mono } from "next/font/google";

import { publicEnvironment } from "@/config/environment.public";

import "./globals.css";

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  variable: "--font-atkinson-hyperlegible",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const bigShouldersDisplay = Big_Shoulders({
  variable: "--font-big-shoulders-display",
  weight: ["700", "900"],
  subsets: ["latin"],
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnvironment.appUrl),
  title: {
    default: "Pila",
    template: "%s | Pila",
  },
  description:
    "Pila helps customers find a service, check the line, and take a number before traveling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${atkinsonHyperlegible.variable} ${bigShouldersDisplay.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div id="pila-app-shell">{children}</div>
      </body>
    </html>
  );
}
