import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0E1A",
};

export const metadata: Metadata = {
  title: "HTI Trading Institute Hyderabad | Best Stock Market Course in Secunderabad",
  description:
    "HTI Trading Institute in Tarnaka, Secunderabad offers expert stock market training in Hyderabad. Learn intraday trading, options, technical analysis & more. 2000+ students trained. Join now!",
  keywords: [
    "stock market course Hyderabad",
    "trading institute Hyderabad",
    "HTI trading institute",
    "intraday trading course Hyderabad",
    "options trading course Hyderabad",
    "technical analysis training Hyderabad",
    "share market classes Secunderabad",
    "stock market institute Tarnaka",
    "NISM certification Hyderabad",
    "share market training Hyderabad",
  ],
  authors: [{ name: "HTI Trading Institute" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://htitradinginstitute.com/" },
  openGraph: {
    type: "website",
    title: "HTI Trading Institute — Best Stock Market Training in Hyderabad",
    description:
      "Join 2000+ students trained at HTI Trading Institute, Hyderabad. Expert-led courses in technical analysis, options trading & intraday. 4.9★ rated.",
    url: "https://htitradinginstitute.com/",
    images: [
      {
        url: "https://htitradinginstitute.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HTI Trading Institute Hyderabad",
      },
    ],
    locale: "en_IN",
    siteName: "HTI Trading Institute",
  },
  twitter: {
    card: "summary_large_image",
    title: "HTI Trading Institute Hyderabad",
    description:
      "Best stock market training institute in Hyderabad. Learn trading from experts.",
    images: ["https://htitradinginstitute.com/og-image.jpg"],
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad, Telangana",
    "geo.position": "17.4218;78.5496",
    ICBM: "17.4218, 78.5496",
  },
};

const educationalOrgSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "HTI Trading Institute",
  alternateName: "Hyderabad Trading Institute",
  url: "https://htitradinginstitute.com",
  logo: "https://htitradinginstitute.com/logo.png",
  description:
    "HTI Trading Institute is a premier stock market training institute in Hyderabad offering courses in technical analysis, intraday trading, options trading, and fundamental analysis.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "#305, 3rd Floor, Queens Building, Tarnaka",
    addressLocality: "Secunderabad",
    addressRegion: "Telangana",
    postalCode: "500007",
    addressCountry: "IN",
  },
  email: "htitradinginstitute@gmail.com",
  geo: { "@type": "GeoCoordinates", latitude: 17.4218, longitude: 78.5496 },
  sameAs: [
    "https://www.instagram.com/hti_trading_institute/",
    "https://www.justdial.com/Hyderabad/HTI-Trading-Institute-Near-Airtel-Office-Tarnaka",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "150",
    bestRating: "5",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Stock Market Courses",
    itemListElement: [
      { "@type": "Course", name: "Basic Stock Market Course", description: "Foundation course for beginners" },
      { "@type": "Course", name: "Technical Analysis Training", description: "Chart patterns, indicators, and price action" },
      { "@type": "Course", name: "Intraday Trading Course", description: "Day trading strategies and live sessions" },
      { "@type": "Course", name: "Options Trading Course", description: "Options strategies and derivatives" },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What courses does HTI Trading Institute offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HTI Trading Institute offers courses in Basic Stock Market, Technical Analysis, Intraday Trading, Options Trading, Fundamental Analysis, and NISM Certification preparation.",
      },
    },
    {
      "@type": "Question",
      name: "Where is HTI Trading Institute located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HTI Trading Institute is located at #305, 3rd Floor, Queens Building, Tarnaka, Secunderabad, Hyderabad, Telangana – 500007.",
      },
    },
    {
      "@type": "Question",
      name: "Is HTI Trading Institute good for beginners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! HTI Trading Institute offers beginner-friendly courses that start from the basics of the stock market and gradually progress to advanced trading strategies.",
      },
    },
    {
      "@type": "Question",
      name: "How many students has HTI trained?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HTI Trading Institute has trained 2000+ students since its inception, with a 4.9/5 rating on Justdial from 150+ reviews.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://htitradinginstitute.com" },
    { "@type": "ListItem", position: 2, name: "Courses", item: "https://htitradinginstitute.com/#courses" },
    { "@type": "ListItem", position: 3, name: "Contact", item: "https://htitradinginstitute.com/#contact" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Prevent theme flash on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hti-theme');document.documentElement.setAttribute('data-theme',t||'dark');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalOrgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
