import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { GlobalOverlays } from "@/components/layout/GlobalOverlays";
import { Providers } from "@/components/layout/Providers";

const sans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://3usygang.com"),
  title: { default: "3usy Gang — Built Different", template: "%s — 3usy Gang" },
  description: "Luxury streetwear from the underground. Heavyweight tees, hoodies, cargo and denim made in limited runs.",
  openGraph: {
    title: "3usy Gang — Built Different",
    description: "Luxury streetwear from the underground. Drop 01 available now.",
    images: [{ url: "/images/campaigns/hero-garage.webp", width: 1536, height: 864 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="label sr-only z-[100] bg-ink px-4 py-3 text-bone focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <NewsletterSection />
        <Footer />
        <GlobalOverlays />
        </Providers>
      </body>
    </html>
  );
}
