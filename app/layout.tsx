import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import Footer from "@/components/layout/Footer";
import { ShopProvider } from "@/components/layout/ShopProvider";
import ShopPanels from "@/components/ui/ShopPanels";
import AppChrome from "@/components/layout/AppChrome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "ELVORA | Contemporary Fashion",
  description: "Discover timeless contemporary fashion for women and men.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <body className="min-h-screen">
        <ShopProvider>
          <AppChrome />
          {children}
          <Footer />
          <ShopPanels />
        </ShopProvider>
      </body>
    </html>
  );
}
