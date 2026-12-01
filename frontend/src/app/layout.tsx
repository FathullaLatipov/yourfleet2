import type { Metadata } from "next";
import { Inter, Spectral } from "next/font/google";

import { AuthProvider } from "@/lib/auth";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RingCentralPhone } from "@/components/RingCentralPhone";
import "./globals.css";

// Editorial serif for the APP (small-caps applied in globals.css).
const spectral = Spectral({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-serif",
});

// Sans for the MARKETING pages (landing / header / footer) via the .ui-sans class.
const inter = Inter({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-ui-sans",
});

export const metadata: Metadata = {
  title: "YourFleet — Truck repair, negotiated prices",
  description:
    "Find trusted truck repair shops across the US. Compare verified partner offers, request quotes, and book repairs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spectral.variable} ${inter.variable} min-h-screen flex flex-col`}>
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <RingCentralPhone />
        </AuthProvider>
      </body>
    </html>
  );
}
