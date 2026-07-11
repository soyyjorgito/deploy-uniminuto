import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CARVILDC — Soluciones para agua y contra incendio",
  description:
    "Racores, adaptadores, válvulas y tuberías de alta presión para sistemas de abastecimiento de agua, riego y protección contra incendio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-neutral-900">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
