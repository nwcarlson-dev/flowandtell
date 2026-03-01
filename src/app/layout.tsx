import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flow & Tell — Web Design & Development near Kewanee, IL",
  description:
    "Affordable web design and development for local businesses in Kewanee, Galesburg, Peoria, Princeton, Geneseo, and central Illinois. Custom websites that look great and drive results.",
  metadataBase: new URL("https://flowandtell.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Flow & Tell — Web Design & Development near Kewanee, IL",
    description:
      "Affordable web design and development for local businesses in central Illinois. Custom websites that look great and drive results.",
    url: "https://flowandtell.dev",
    siteName: "Flow & Tell",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow & Tell — Web Design for Local Businesses",
    description:
      "Custom web design and development for businesses near Kewanee, Galesburg, Peoria, and central Illinois.",
  },
  keywords: [
    "web design Kewanee IL",
    "web development central Illinois",
    "website design Galesburg IL",
    "web developer Peoria IL",
    "small business website Illinois",
    "affordable web design Illinois",
    "local business website",
    "Princeton IL web design",
    "Geneseo IL web design",
    "Flow and Tell",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="bistro">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Flow & Tell",
              url: "https://flowandtell.dev",
              description:
                "Affordable web design and development for local businesses in central Illinois.",
              areaServed: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: 41.2456,
                  longitude: -89.9243,
                },
                geoRadius: "72420",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kewanee",
                addressRegion: "IL",
                postalCode: "61443",
                addressCountry: "US",
              },
              priceRange: "$$",
              knowsAbout: [
                "Web Design",
                "Web Development",
                "Small Business Websites",
                "Restaurant Websites",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
