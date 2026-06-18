import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LoadingScreen } from "@/components/loading-screen";
import { AnimatedCursor } from "@/components/animated-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingCTA } from "@/components/floating-cta";
import { BackToTop } from "@/components/back-to-top";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Texas Gym | Elite Fitness Center in Dallas, TX",
  description: "Join the premier fitness destination in Dallas. Texas Gym offers world-class equipment, expert personal training, and an unmatched luxury training atmosphere.",
  keywords: ["Texas Gym", "Dallas Gym", "Luxury Fitness Center", "Elite Gym", "Personal Training Dallas", "Dallas TX Fitness"],
  openGraph: {
    title: "Texas Gym | Elite Fitness Center in Dallas",
    description: "Join the premier fitness destination in Dallas. Texas Gym offers world-class equipment and expert personal training.",
    url: "https://texasgym.demo", // Placeholder URL
    siteName: "Texas Gym",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Texas Gym Elite Fitness",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Texas Gym | Elite Fitness Center in Dallas",
    description: "Join the premier fitness destination in Dallas.",
    images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"],
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "name": "Texas Gym",
  "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
  "@id": "https://texasgym.demo",
  "url": "https://texasgym.demo",
  "telephone": "+1 214-328-8025",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2324 Oates Dr",
    "addressLocality": "Dallas",
    "addressRegion": "TX",
    "postalCode": "75228",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.814018,
    "longitude": -96.656822
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "05:00",
    "closes": "01:00"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "240"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${oswald.variable} min-h-screen font-sans antialiased bg-background text-foreground overflow-x-hidden selection:bg-primary/30`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-primary focus:text-white focus:outline-none focus:ring-2 focus:ring-white rounded-md font-bold">
            Skip to main content
          </a>
          
          <LoadingScreen />
          <AnimatedCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-grow pt-24 md:pt-28">
            {children}
          </main>
          <FloatingCTA />
          <BackToTop />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
