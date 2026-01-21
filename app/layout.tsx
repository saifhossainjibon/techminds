import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Techminds Creative Solutions | Web Development Agency",
  description: `Techminds Creative Solutions is a dynamic web development agency dedicated to helping entrepreneurs and creative businesses thrive online. We specialize in building modern, responsive, and visually stunning websites tailored to industries like video editing, graphic design, travel, fashion, and e-commerce.
Our approach combines elegant design, cutting-edge technology, and a deep understanding of brand identity to create digital experiences that don’t just look good — they convert.
Whether you're launching a startup or refreshing your brand, Techminds delivers sleek, high-performance websites that reflect your vision and set you apart in the digital landscape.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
