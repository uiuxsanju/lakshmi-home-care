import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { business, packages } from "@/lib/data";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});

// TODO: replace with the real domain once the site is hosted.
const SITE_URL = "https://lakshmihomecare.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lakshmi Home Care Services | Home Deep Cleaning, AC Service & Painting in Vizag",
  description:
    "Professional home deep cleaning, washroom cleaning, AC service, painting, ceiling and interiors in Visakhapatnam (Vizag). 2BHK from ₹4,000. No GST, no hidden charges. Book on WhatsApp: 90639 46143.",
  keywords: [
    "home cleaning Vizag",
    "deep cleaning Visakhapatnam",
    "AC service Vizag",
    "washroom cleaning Vizag",
    "painting services Vizag",
    "false ceiling Vizag",
    "interiors Vizag",
    "Lakshmi Home Care",
  ],
  openGraph: {
    title: "Lakshmi Home Care Services, Vizag",
    description: "Clean Spaces, Better Living. Deep cleaning, AC, painting & interiors across Vizag. Book on WhatsApp.",
    images: ["/images/hero-lakshmi-team.webp"],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#061a40",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HouseCleaningService",
  name: business.name,
  image: `${SITE_URL}/logo.png`,
  telephone: `+91${business.phone}`,
  url: SITE_URL,
  slogan: business.tagline,
  areaServed: { "@type": "City", name: "Visakhapatnam" },
  address: { "@type": "PostalAddress", addressLocality: "Visakhapatnam", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
  sameAs: [business.instagram],
  priceRange: "₹450 – ₹6,500",
  makesOffer: packages.map((p) => ({
    "@type": "Offer",
    name: p.title,
    price: p.price,
    priceCurrency: "INR",
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
