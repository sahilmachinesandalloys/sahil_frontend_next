import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400" },
    { path: "../fonts/inter-700.woff2", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sahilcnc.com"),
  title: { default: "CNC Machine Tools | Sahil Machines · SURAJ", template: "%s | Sahil Machines · SURAJ" },
  description:
    "CNC machine tools for heavy industry, made in Batala, India since 1965. Choose a machine by component, operation or model.",
  // Remove before launch: keeps the unfinished site out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#142b40" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body id="top">
        <a
          href="#content"
          className="absolute left-2 top-2 z-[60] -translate-y-20 bg-white px-4 py-2 font-bold focus:translate-y-0"
        >
          Skip to content
        </a>
        {/* Without JavaScript nothing can animate in, so show everything. */}
        <noscript>
          <style>
            {
              "[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-accordion-panel]{grid-template-rows:1fr!important;visibility:visible!important}[data-accordion-panel] *{opacity:1!important}"
            }
          </style>
        </noscript>
        <MotionProvider>
          <TopBar />
          <Header />
          <main id="content" tabIndex={-1} className="overflow-x-clip outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
