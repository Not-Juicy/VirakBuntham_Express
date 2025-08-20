import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vireak Buntham Express - Bus Transportation Service",
  description: "Premium bus transportation service offering comfortable and reliable travel across Cambodia. Book your tickets online for a seamless journey experience.",
  keywords: ["Vireak Buntham", "bus service", "transportation", "Cambodia", "travel", "tickets", "express bus"],
  authors: [{ name: "Vireak Buntham Express" }],
  openGraph: {
    title: "Vireak Buntham Express",
    description: "Premium bus transportation service across Cambodia",
    url: "https://vireakbuntham.com",
    siteName: "Vireak Buntham Express",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vireak Buntham Express",
    description: "Premium bus transportation service across Cambodia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
