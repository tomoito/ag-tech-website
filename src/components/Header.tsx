"use client";

import { useState, useRef } from "react";
import Link from "next/link";

const productCategories = [
  {
    icon: "🗄️",
    title: "データベース",
    products: ["Actian Zen", "Actian PSQL", "Actian Vector"],
  },
  {
    icon: "🔒",
    title: "アプリケーション保護",
    products: ["PreEmptive Protection", "DashO"],
  },
  {
    icon: "📄",
    title: "帳票・ドキュメント作成",
    products: ["FastReport .NET", "FastReport VCL"],
  },
  {
    icon: "🔀",
    title: "ファイル比較・マージ",
    products: ["Araxis Merge", "Araxis Find"],
  },
  {
    icon: "⚙️",
    title: "開発ツール・コンポーネント",
    products: ["DevExpress", "ComponentOne", "TX Text Control"],
  },
  {
    icon: "☁️",
    title: "クラウド・インテグレーション",
    products: ["AWS導入支援", "Azure移行"],
  },
];

const nav = [
  { label: "ダウンロード", href: "#downloads" },
  { label: "サポート", href: "#support" },
  { label: "購入", href: "#purchase" },
  { label: "会社情報", href: "#company" },
  { label: "ニュース", href: "#news" },
  { label: "採用", href: "#recruit" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileProdOpen, setMobileProdOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top bar */}
      <div className="bg-[#0057a8] text-white text-xs py-1.5 px-4 flex justify-end gap-4">
        <Link href="#contact" className="hover:underline">お問い合わせ</Link>
        <Link href="#recruit" className="hover:underline">採用情報</Link>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-8 h-8 rounded bg-[#0057a8] flex items-center justify-center">
              <span className="text-white font-black text-sm">AG</span>
            </div>
            <div className="leading-tight">
              <div className="text-[#0057a8] font-bold text-lg tracking-tight">エージーテック</div>
              <div className="text-gray-500 text-[10px] tracking-widest uppercase">AG-TECH Co., Ltd.</div>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* 製品一覧：メガメニュー */}
          <div
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 rounded-md transition-colors font-medium">
              製品一覧
              <svg
                className={`w-3 h-3 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Mega menu dropdown */}
            {megaOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[700px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                {/* Arrow */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45" />

                <div className="grid grid-cols-3 divide-x divide-gray-100">
                  {productCategories.map((cat) => (
                    <div key={cat.title} className="p-4">
                      {/* Category header */}
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="text-base">{cat.icon}</span>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                          {cat.title}
                        </span>
                      </div>
                      {/* Product links */}
                      <ul className="space-y-0.5">
                        {cat.products.map((product) => (
                          <li key={product}>
                            <a
                              href="#products"
                              onClick={() => setMegaOpen(false)}
                              className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 transition-colors group"
                            >
                              <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-[#0057a8] shrink-0 transition-colors" />
                              {product}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 border-t border-gray-100 px-5 py-2.5">
                  <a
                    href="#products"
                    onClick={() => setMegaOpen(false)}
                    className="flex items-center justify-center gap-1 text-sm text-[#0057a8] font-medium hover:underline"
                  >
                    すべての製品を見る →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Other nav items */}
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 rounded-md transition-colors font-medium"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="#contact"
            className="ml-3 px-4 py-2 bg-[#0057a8] text-white text-sm rounded-full hover:bg-[#003d7a] transition-colors font-medium"
          >
            お問い合わせ
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="メニュー"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
          {/* 製品一覧（アコーディオン） */}
          <button
            onClick={() => setMobileProdOpen(!mobileProdOpen)}
            className="flex items-center justify-between px-3 py-2.5 text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 rounded-md transition-colors text-left"
          >
            製品一覧
            <svg
              className={`w-3.5 h-3.5 transition-transform ${mobileProdOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {mobileProdOpen && (
            <div className="ml-3 mb-1 space-y-3">
              {productCategories.map((cat) => (
                <div key={cat.title}>
                  {/* Category label */}
                  <div className="flex items-center gap-1.5 px-2 py-1 text-xs font-bold text-gray-400 uppercase tracking-wide">
                    <span>{cat.icon}</span>
                    {cat.title}
                  </div>
                  {/* Products */}
                  <ul className="space-y-0.5">
                    {cat.products.map((product) => (
                      <li key={product}>
                        <a
                          href="#products"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 rounded-md transition-colors"
                        >
                          <span className="w-1 h-1 rounded-full bg-gray-300 shrink-0" />
                          {product}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm text-gray-700 hover:text-[#0057a8] hover:bg-blue-50 rounded-md transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-2.5 bg-[#0057a8] text-white text-sm rounded-full text-center"
          >
            お問い合わせ
          </Link>
        </nav>
      )}
    </header>
  );
}
