
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daalops | زیرساختی قدرتمند برای آینده",
  description:
    "خدمات هاستینگ، سرور اختصاصی، VPS و زیرساخت ابری با دال اپس.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
