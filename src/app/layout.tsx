import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { QuantumBackground } from "@/components/effects";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EaaS - Trust Infrastructure That Works with Bank Grade Security",
    template: "%s | EaaS Trust Infrastructure",
  },
  description:
    "Bank-grade, blockchain-secured Escrow-as-a-Service platform for B2B Marketplaces, Freelance, PropTech, and Logistics. The definitive trust layer for Digital India.",
  keywords: [
    "escrow",
    "fintech",
    "blockchain",
    "B2B payments",
    "digital trust",
    "escrow service",
    "India fintech",
    "secure payments",
    "Hyperledger",
    "enterprise blockchain",
  ],
  authors: [{ name: "EaaS Trust Infrastructure" }],
  creator: "EaaS",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://eaas.io",
    siteName: "EaaS Trust Infrastructure",
    title: "EaaS - Trust Infrastructure That Works with Bank Grade Security",
    description:
      "Bank-grade, blockchain-secured Escrow-as-a-Service platform. The definitive trust layer for Digital India.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EaaS Trust Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EaaS - Trust Infrastructure That Works with Bank Grade Security",
    description: "Bank-grade, blockchain-secured Escrow-as-a-Service platform.",
    images: ["/og-image.png"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <QuantumBackground />
        <Header />
        <main className="pt-16 md:pt-20">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
