import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMZenith | AI Automation & Web Development Agency",
  description:
    "Building Smarter Digital Solutions — AI automation, chatbot development, web applications, e-commerce, CRM dashboards, and SEO optimization. Transform your business with cutting-edge technology.",
  keywords:
    "AI automation, web development, chatbot development, e-commerce, CRM dashboard, SEO optimization, WhatsApp automation, Telegram bot, email automation, website maintenance, SMZenith",
  authors: [{ name: "SMZenith" }],
  openGraph: {
    title: "SMZenith | AI Automation & Web Development Agency",
    description:
      "Building Smarter Digital Solutions — AI automation, chatbot development, web applications, and more.",
    url: "https://smzenith.com",
    siteName: "SMZenith",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SMZenith | AI Automation & Web Development Agency",
    description: "Building Smarter Digital Solutions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
