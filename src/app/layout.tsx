import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/layout/Header";
import { FloatingBottomNav } from "@/components/layout/FloatingBottomNav";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { Toast } from "@/components/ui/Toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://peppablock.in"
  ),
  title: {
    default: "PEPPABLOCK — Everyday Essentials. Better Living.",
    template: "%s | PEPPABLOCK",
  },
  description:
    "Discover thoughtfully selected home, kitchen, and lifestyle essentials by PEPPABLOCK. Minimal, durable, modern everyday products crafted for simpler living.",
  keywords: [
    "PEPPABLOCK",
    "home essentials",
    "kitchen essentials",
    "oil spray dispenser",
    "storage jars",
    "minimalist home India",
  ],
  openGraph: {
    title: "PEPPABLOCK — Everyday Essentials. Better Living.",
    description:
      "Modern, accessible, premium-looking home, kitchen and lifestyle essentials.",
    type: "website",
    locale: "en_IN",
    siteName: "PEPPABLOCK",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-brand-white text-brand-charcoal antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingBottomNav />
          <CartDrawer />
          <SearchOverlay />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
