import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY_INFO, OFFICES } from "@/data/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vts-bd.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VTS | Vertical Transportation System — Kasper Elevator & Power Solutions",
    template: "%s | VTS — Vertical Transportation System",
  },
  description:
    "Authorized distributor of Kasper Elevator Co., Ltd. (German Heritage since 1945) in Bangladesh. Turnkey elevator, escalator, moving walk, generator & ARD installation, modernization, and 24/7 maintenance.",
  keywords: [
    "Vertical Transportation System",
    "VTS Bangladesh",
    "Kasper Elevator Bangladesh",
    "Passenger Elevator Dhaka",
    "Hospital Bed Lift",
    "Panorama Elevator",
    "Car Lift Bangladesh",
    "Escalator Moving Walk",
    "Elevator Maintenance 24/7",
    "Diesel Generator ATS ARD",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: COMPANY_INFO.name,
    title: "VTS | Vertical Transportation System — Moving People • Connecting Spaces",
    description:
      "Authorized distributor of Kasper Elevator in Bangladesh. Supply, installation, modernization & 24/7 maintenance.",
    images: [
      {
        url: "/assets/brand/cover.jpeg",
        width: 1200,
        height: 630,
        alt: "Vertical Transportation System — Kasper Elevator Bangladesh",
      },
    ],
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.shortName,
    description: metadata.description,
    url: siteUrl,
    telephone: COMPANY_INFO.hotline,
    email: COMPANY_INFO.email,
    foundingDate: "2008",
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICES[0].address,
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    areaServed: "Bangladesh",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-[#07162e] text-slate-50 antialiased selection:bg-[#d4af37] selection:text-[#07162e]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
