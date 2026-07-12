import type { Metadata } from "next";

import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { Providers } from "../components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nexora Commerce | Premium UK Furniture",
    template: "%s | Nexora Commerce",
  },
  description:
    "Premium UK furniture for considered living. Crafted to last, designed to inspire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-bg text-ink antialiased">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
