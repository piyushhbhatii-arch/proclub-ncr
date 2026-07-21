import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import ThemeProvider from "@/components/providers/ThemeProvider";
import AppChrome from "@/components/layout/AppChrome";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Luxury Real Estate in Greater Noida`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Greater Noida real estate",
    "independent houses Greater Noida",
    "villas Greater Noida",
    "plots Greater Noida",
    "commercial property Greater Noida",
    "industrial land Greater Noida",
    "agricultural land Greater Noida",
    "Pro Club NCR",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Luxury Real Estate in Greater Noida`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Luxury Real Estate in Greater Noida`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AppChrome>{children}</AppChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
