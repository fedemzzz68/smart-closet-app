import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "zipfit - AI Style Assistant",
  description: "Your personal AI-powered wardrobe and outfit generator",
  keywords: ["fashion", "wardrobe", "AI", "style", "outfit", "clothing"],
  authors: [{ name: "zipfit" }],
  creator: "zipfit",
  publisher: "zipfit",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "zipfit - AI Style Assistant",
    description: "Your personal AI-powered wardrobe and outfit generator",
    url: "/",
    siteName: "zipfit",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "zipfit - AI Style Assistant",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "zipfit - AI Style Assistant",
    description: "Your personal AI-powered wardrobe and outfit generator",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  );
}
