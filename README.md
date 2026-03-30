# エージーテック株式会社 — コーポレートサイト

Next.js + TypeScript + Tailwind CSS で構築したモダンコーポレートサイト。

## 開発環境のセットアップ

```bash
npm install
npm run dev
```

→ http://localhost:3000 で確認

## デプロイ（Vercel）

1. [vercel.com](https://vercel.com) でアカウント作成
2. 「Import Git Repository」からこのリポジトリを選択
3. **以降は `git push` するだけで自動デプロイ**

## プレゼンテーションスライド

```
http://localhost:3000/slides.html
```

ブラウザで開き、矢印キーまたは画面下のボタンでページを切り替え。

## ディレクトリ構成

```
src/
├── app/
│   ├── layout.tsx       # HTMLテンプレート
│   ├── page.tsx         # トップページ
│   └── globals.css      # グローバルスタイル
└── components/
    ├── Header.tsx        # ナビゲーション
    ├── Hero.tsx          # ヒーローセクション
    ├── Products.tsx      # 製品一覧
    ├── Downloads.tsx     # ダウンロード
    ├── Support.tsx       # サポート
    ├── News.tsx          # ニュース
    ├── Company.tsx       # 会社情報
    ├── Contact.tsx       # お問い合わせフォーム
    └── Footer.tsx        # フッター

public/
└── slides.html           # 刷新提案スライド
```

## 技術スタック

| 項目 | 採用技術 |
|------|---------|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS |
| ホスティング | Vercel |
| CI/CD | GitHub Actions + Vercel Auto Deploy |
