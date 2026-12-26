import { me } from "@/content/site";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";

// Drawn from highway signs, which have to be read at a glance.
const overpass = Overpass({
  subsets: ["latin"],
  variable: "--font-overpass",
});

export const metadata: Metadata = {
  metadataBase: new URL(me.url),
  title: { default: me.name, template: `%s | ${me.name}` },
  description: me.description,
  openGraph: {
    title: me.name,
    description: me.description,
    url: me.url,
    siteName: me.name,
    locale: "en_CA",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: me.name },
};

export const viewport: Viewport = {
  themeColor: "#ffc3cd",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
