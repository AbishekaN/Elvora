import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { ShopProvider } from "@/components/layout/ShopProvider";
import ShopPanels from "@/components/ui/ShopPanels";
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
          <AnnouncementBar />
          <Navbar />
          {children}
          <Footer />
          <ShopPanels />
        </ShopProvider>
      </body>
    </html>
  );
}
