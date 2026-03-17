import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "TravelCRM – מערכת CRM לסוכנות נסיעות",
  description: "ניהול לידים, לקוחות וטיולים בקלות",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="dark">
      <body className={`${inter.variable} antialiased bg-[#0a0a0f] text-[#f0f0f5]`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
