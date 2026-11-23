import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { publicEnvironment } from "@/config/environment.public";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div id="pila-app-shell">{children}</div>
      </body>
    </html>
  );
}
