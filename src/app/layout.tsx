import type { Metadata, Viewport } from "next";
import { B612, Barlow_Semi_Condensed } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { business, categories, logo } from "@/data/vflight";
import "./globals.css";

// B612 was drawn for Airbus cockpit displays.
const b612 = B612({ variable: "--font-b612", subsets: ["latin"], weight: ["400", "700"] });
const barlow = Barlow_Semi_Condensed({ variable: "--font-barlow", subsets: ["latin"], weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
  openGraph: { type: "website", locale: "en_AU", siteName: business.name },
};

export const viewport: Viewport = { themeColor: "#0a1119" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  url: business.url,
  description: business.description,
  image: `${business.url}${logo.src}`,
  telephone: business.phone,
  email: business.email,
  sameAs: [business.facebook, business.instagram],
  areaServed: { "@type": "City", name: "Brisbane" },
  address: {
    "@type": "PostalAddress",
    addressLocality: business.suburb,
    addressRegion: "QLD",
    postalCode: business.postcode,
    addressCountry: "AU",
  },
  makesOffer: Object.values(categories).flatMap((category) =>
    category.options.map((option) => ({
      "@type": "Offer",
      name: `${category.label}: ${option.label}`,
      price: option.price,
      priceCurrency: "AUD",
    })),
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${b612.variable} ${barlow.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-deck font-sans text-body">
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
