import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RozgarHub PK – 1000+ Pakistani Jobs | Apply Online",
    template: "%s | RozgarHub PK",
  },
  description:
    "Pakistan ki 1000+ jobs ek jagah. Apni pasandeeda job select karein, Rs 500 application fee ada karein aur online form submit karein.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
