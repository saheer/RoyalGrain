import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_URL } from "@/sanity/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Needed so canonical and social-image URLs are absolute
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* images come straight from Sanity's CDN: open that connection early */}
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        {/* The footer reads Sanity data: stream it behind a same-coloured placeholder so the
            rest of the page never waits for it (required with cacheComponents) */}
        <Suspense
          fallback={<div aria-hidden className="mt-auto min-h-[420px] bg-[#301200]" />}
        >
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
