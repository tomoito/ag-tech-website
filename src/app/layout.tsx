import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "エージーテック株式会社 | ITソリューション総合サポート",
  description: "豊富なノウハウと卓越した先見性で、企業のITソリューションをトータルサポート。データベース、アプリケーション保護、帳票作成など多彩な製品ラインナップ。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
