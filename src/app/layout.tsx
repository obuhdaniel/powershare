import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://powershare.energy'),
  title: {
    default: "PowerShare - Turn Excess Solar Energy Into Income",
    template: "%s | PowerShare",
  },
  description: "Peer-to-peer solar energy marketplace for African communities. Sell your excess solar power, buy local energy, and power your community.",
  keywords: [
    "solar energy",
    "renewable energy",
    "peer-to-peer energy",
    "energy marketplace",
    "solar power",
    "Africa energy",
    "clean energy",
    "sustainable energy",
    "solar income",
    "energy trading",
  ],
  authors: [{ name: "PowerShare Team" }],
  creator: "PowerShare",
  publisher: "PowerShare",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://powershare.energy",
    siteName: "PowerShare",
    title: "PowerShare - Turn Excess Solar Energy Into Income",
    description: "Peer-to-peer solar energy marketplace for African communities. Sell your excess solar power, buy local energy, and power your community.",
    images: [
      {
        url: "/image.png",
        width: 1200,
        height: 630,
        alt: "PowerShare - Solar Energy Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PowerShare - Turn Excess Solar Energy Into Income",
    description: "Peer-to-peer solar energy marketplace for African communities. Sell your excess solar power, buy local energy, and power your community.",
    images: ["/image.png"],
    creator: "@powershare",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plusJakarta.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-leaf-600"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
