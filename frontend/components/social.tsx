// Social profiles and their brand badges, shared by the Footer and the "Stay Connected" banner.
// The addresses below apply only while the "Footer (all pages)" document has no social links.
import type { ReactNode } from "react";

export const DEFAULT_SOCIAL_LINKS = [
  {
    platform: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/royalgrainwoodcraft",
  },
  {
    platform: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/royalgrainwoodcraft",
  },
  {
    platform: "youtube",
    label: "YouTube",
    url: "https://www.youtube.com/@royalgrainwoodcraft",
  },
];

// Round social badges: crisp white glyph on the platform colour, ringed in gold.
export const SOCIAL_ICONS: Record<string, { bg: string; glow: string; icon: ReactNode }> = {
  facebook: {
    bg: "bg-[#1877F2]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(24,119,242,0.8)]",
    icon: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" />,
  },
  instagram: {
    bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(214,36,159,0.8)]",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.9" cy="7.1" r="1.1" />
      </>
    ),
  },
  youtube: {
    bg: "bg-[#FF0000]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(255,0,0,0.75)]",
    icon: <path d="M21 8.2a2.4 2.4 0 0 0-1.7-1.7C17.8 6.1 12 6.1 12 6.1s-5.8 0-7.3.4A2.4 2.4 0 0 0 3 8.2C2.6 9.7 2.6 12 2.6 12s0 2.3.4 3.8a2.4 2.4 0 0 0 1.7 1.7c1.5.4 7.3.4 7.3.4s5.8 0 7.3-.4a2.4 2.4 0 0 0 1.7-1.7c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8zM10.2 14.6V9.4l4.6 2.6z" />,
  },
  x: {
    bg: "bg-[#14110f]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(255,255,255,0.35)]",
    icon: <path d="M17.6 4h2.9l-6.3 7.2L21.6 20h-5.8l-4.5-5.9L6.1 20H3.2l6.8-7.7L2.8 4h5.9l4.1 5.4zm-1 14.3h1.6L7.9 5.6H6.2z" />,
  },
};
