import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "الشفاء الأخضر | أصالة العطارة ونقاء الطبيعة في الجزائر",
  description:
    "متجر الشفاء الأخضر للأعشاب الطبية والزيوت الطبيعية والعسل العضوي في الجزائر. منتجات طبيعية 100%، توصيل لـ58 ولاية، الدفع عند الاستلام.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="[suspicious link removed]" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="[suspicious link removed]"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--color-bg)] font-tajawal text-[var(--color-text)] antialiased">
        {children}
      </body>
    </html>
  );
}