import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Trusted Home Care in Chittarikkal, Kasaragod`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "home care Kerala",
    "elderly care Kasaragod",
    "patient care Chittarikkal",
    "home nursing Kerala",
    "caregivers Kasaragod",
  ],
  openGraph: {
    title: `${site.name} — Trusted Home Care`,
    description: site.description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Trusted Home Care`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  // RealFaviconGenerator: emits <meta name="apple-mobile-web-app-title" content="CareAssist" />
  appleWebApp: { title: "CareAssist" },
};

export const viewport: Viewport = {
  themeColor: "#0d4d44",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} h-full`}
    >
      <body className="bg-white">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
