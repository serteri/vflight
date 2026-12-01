import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { business, categories, logo } from "@/data/vflight";
import "./globals.css";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
  openGraph: { type: "website", locale: "en_AU", siteName: business.name },
};

export const viewport: Viewport = { themeColor: "#161616" };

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
    <html lang="en-AU" className={`${poppins.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-body">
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
