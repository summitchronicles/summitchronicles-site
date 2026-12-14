import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import './globals-mobile.css';
import {
  OrganizationStructuredData,
  BreadcrumbStructuredData,
} from './components/seo/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL('https://summitchronicles.com'),
  manifest: '/manifest.webmanifest',
  title: {
    default: 'Summit Chronicles - Journey to the Summit',
    template: '%s | Summit Chronicles',
  },
  description:
    "Follow Sunith Kumar's systematic training, preparation, and expedition journey toward conquering the Seven Summits. Expert insights on high-altitude mountaineering, fitness, and gear.",
  keywords:
    'mountaineering, training, expedition, Everest, Seven Summits, adventure, high altitude, climbing, Sherpa culture',
  authors: [{ name: 'Sunith Kumar' }],
  creator: 'Sunith Kumar',
  publisher: 'Summit Chronicles',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://summitchronicles.com',
    siteName: 'Summit Chronicles',
    title: 'Summit Chronicles - Journey to the Seven Summits',
    description:
      'Follow the systematic training, preparation, and expedition journey toward mountaineering excellence.',
    images: [
      {
        url: '/images/sunith-home-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Summit Chronicles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Summit Chronicles - Journey to the Seven Summits',
    description:
      'Follow the systematic training, preparation, and expedition journey toward mountaineering excellence.',
    creator: '@summitchronicles',
    images: ['/images/sunith-home-hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const GA_MEASUREMENT_ID = 'G-2NJSFLQYZP';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <OrganizationStructuredData />
        <BreadcrumbStructuredData />
      </head>
      <body className="font-sans antialiased text-white bg-black mobile-safe">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
// Deployment force trigger - Sun Sep 21 22:01:40 IST 2025
