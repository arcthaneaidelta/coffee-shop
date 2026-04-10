import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/providers/smooth-scrolling";
import CartDrawer from "@/components/shop/cart-drawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "L'Arôme | Premium Specialty Coffee Experience",
  description: "Experience the art of coffee with L'Arôme. Luxury roasts, personalized blends, and a cinematic digital experience.",
  keywords: ["coffee", "specialty coffee", "luxury", "espresso", "subscription"],
  authors: [{ name: "L'Arôme Artisans" }],
  openGraph: {
    title: "L'Arôme | Premium Specialty Coffee",
    description: "The gold standard of digital coffee experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-cream text-matte-black font-sans antialiased">
        <SmoothScrolling>
          <CartDrawer />
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}


