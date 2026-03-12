import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const notoThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-thai",
});

export const metadata: Metadata = {
  title: "BlueMart - ช้อปปิ้งออนไลน์",
  description: "แพลตฟอร์มอีคอมเมิร์ซที่รวมสินค้าคุณภาพจากแบรนด์ชั้นนำ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${inter.variable} ${notoThai.variable}`}>
      <body className="font-thai antialiased">
        {children}
      </body>
    </html>
  );
}
