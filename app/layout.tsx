import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: "First China Trip | China Private Trips for First-Time Visitors",
    template: "%s | First China Trip",
  },
  description: siteConfig.description,
  openGraph: {
    title: "First China Trip | China Private Trips for First-Time Visitors",
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    siteName: siteConfig.brandName,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
