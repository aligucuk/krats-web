import "./globals.css";
import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "KRATS | Modern Klinik Yönetimi",
  description:
    "KRATS ile randevu, hasta, finans, stok ve rapor süreçlerini tek panelden yönetin.",
  metadataBase: new URL("https://krats.com.tr"),
  openGraph: {
    title: "KRATS | Modern Klinik Yönetimi",
    description:
      "Klinikler için modern yönetim paneli: randevu, hasta, finans, stok, rapor.",
    url: "https://krats.com.tr",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}