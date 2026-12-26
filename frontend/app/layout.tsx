import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/sanity/lib/seo";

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
  applicationName: SITE_NAME,
  // Indexing is explicitly allowed; pages can still opt out in Sanity (SEO > noindex)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

// Tells Google who the site belongs to, under both "Royal Grain" and "Royal Grain Woodcraft"
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["Royal Grain", "Royal Grain Woodcraft", "royalgrainwoodcraft"],
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": ["LocalBusiness", "FurnitureStore"],
      "@id": `${SITE_URL}/#organization`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["Royal Grain", "Royal Grain Woodcraft"],
      description: DEFAULT_DESCRIPTION,
      logo: `${SITE_URL}/RoyalGrain_logo_1.webp`,
      image: `${SITE_URL}/RoyalGrain_logo_1.webp`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Puthentheru",
        addressLocality: "Malappuram",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: "Kerala, India",
      sameAs: [
        "https://www.facebook.com/royalgrainwoodcraft",
        "https://www.instagram.com/royalgrainwoodcraft",
        "https://www.youtube.com/@royalgrainwoodcraft",
      ],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
          }}
        />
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
