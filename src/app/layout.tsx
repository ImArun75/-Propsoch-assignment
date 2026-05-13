import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Propsoch - Smarter Home Buying in Bangalore & Mumbai",
  description:
    "Buy your dream home confidently with Propsoch. Expert guidance, 80+ data-point reports, and zero-bias advice for intelligent homebuyers.",
  keywords: ["real estate", "home buying", "Bangalore", "Mumbai", "property"],
  openGraph: {
    title: "Propsoch - Smarter Home Buying",
    description: "Expert guidance for intelligent homebuyers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
