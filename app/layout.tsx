import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { OrderProvider } from "@/lib/order-context";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCartBar from "@/components/ui/FloatingCartBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Food Junction - Fresh Indian Cooking, Delivered",
  description: "Food Junction cloud kitchen delivers authentic Indian meals — fresh ingredients, expert preparation, at your door in 45 minutes. Kolkata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased font-sans flex flex-col min-h-screen">
        <a href="#main-content" className="skip-nav">Skip to main content</a>
        <CartProvider>
          <OrderProvider>
            <Header />
            <div id="main-content" className="flex-1">{children}</div>
            <Footer />
            <FloatingCartBar />
          </OrderProvider>
        </CartProvider>
      </body>
    </html>
  );
}
