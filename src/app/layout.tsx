import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Champaran Traders | Premium Agro & Textile Exports from India",
  description:
    "Champaran Traders is a leading Indian exporter of premium agricultural products and textiles. Quality rice, grains, spices, cotton, silk, and handloom products shipped to 50+ countries worldwide.",
  keywords: [
    "Indian exports",
    "agricultural products",
    "textile exports",
    "rice exporter",
    "spices from India",
    "cotton fabrics",
    "silk exports",
    "handloom products",
    "B2B trade",
    "Champaran Traders",
  ],
  openGraph: {
    title: "Champaran Traders | Premium Agro & Textile Exports from India",
    description:
      "Leading Indian exporter of premium agricultural products and textiles to 50+ countries worldwide.",
    type: "website",
    locale: "en_US",
    url: "https://champarantraders.com",
    siteName: "Champaran Traders",
  },
  twitter: {
    card: "summary_large_image",
    title: "Champaran Traders | Premium Agro & Textile Exports",
    description:
      "Premium agricultural products and textiles exported from India to the world.",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Champaran Traders",
              description:
                "Premium agricultural and textile exports from India",
              url: "https://champarantraders.com",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9876543210",
                contactType: "sales",
                areaServed: "Worldwide",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Motihari",
                addressRegion: "Bihar",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
