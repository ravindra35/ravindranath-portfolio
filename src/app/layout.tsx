import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} · ${site.title}`,
    template: `%s · ${site.brand}`,
  },
  description: site.tagline,
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Azure",
    "Hyderabad",
    site.name,
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.siteUrl,
    title: `${site.name} · ${site.title}`,
    description: site.tagline,
    siteName: site.brand,
    images: [
      {
        url: site.portrait,
        width: 900,
        height: 1100,
        alt: `${site.name} portrait`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.title}`,
    description: site.tagline,
    images: [site.portrait],
  },
  alternates: {
    canonical: site.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full antialiased">
        <div className="grain" aria-hidden />
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
