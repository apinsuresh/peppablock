import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Header } from "@/components/layout/Header";
import { FloatingBottomNav } from "@/components/layout/FloatingBottomNav";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { Toast } from "@/components/ui/Toast";
import { getAllProducts } from "@/services/productService";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://kaayaa.in"
  ),
  title: {
    default: "Kaayaa — Everyday Essentials. Better Living.",
    template: "%s | Kaayaa",
  },
  description:
    "Discover thoughtfully selected home, kitchen, and lifestyle essentials by Kaayaa. Minimal, durable, modern everyday products crafted for simpler living.",
  keywords: [
    "Kaayaa",
    "home essentials",
    "kitchen essentials",
    "oil spray dispenser",
    "storage jars",
    "minimalist home India",
  ],
  openGraph: {
    title: "Kaayaa — Everyday Essentials. Better Living.",
    description:
      "Modern, accessible, premium-looking home, kitchen and lifestyle essentials.",
    type: "website",
    locale: "en_IN",
    siteName: "Kaayaa",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialCatalog = await getAllProducts();

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-brand-white text-brand-charcoal antialiased">
        <ThemeProvider>
          <StoreProvider initialCatalog={initialCatalog}>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingBottomNav />
            <CartDrawer />
            <SearchOverlay />
            <Toast />
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
