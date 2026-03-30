const news = [
  {
    date: "2026.03.28",
    tag: "製品情報",
    tagColor: "bg-blue-100 text-blue-700",
    title: "Actian Zen v16.0.1 リリースのお知らせ",
    excerpt: "パフォーマンスの大幅改善と新機能を搭載したActian Zenの最新バージョンをリリースしました。",
  },
  {
    date: "2026.03.15",
    tag: "イベント",
    tagColor: "bg-green-100 text-green-700",
    title: "【セミナー】データベース移行ウェビナー開催のご案内（4/15）",
    excerpt: "レガシーデータベースから最新環境へのスムーズな移行手順を解説するオンラインセミナーを開催します。",
  },
  {
    date: "2026.03.01",
    tag: "お知らせ",
    tagColor: "bg-orange-100 text-orange-700",
    title: "年度末サポート体制のご案内（3月31日〜4月5日）",
    excerpt: "年度末・年度始めの期間中のサポート受付時間についてお知らせします。",
  },
  {
    date: "2026.02.20",
    tag: "製品情報",
    tagColor: "bg-blue-100 text-blue-700",
    title: "FastReport .NET 2026.1 新機能のご紹介",
    excerpt: "帳票デザイナーの大幅リニューアルと新しいエクスポート形式に対応した最新バージョンについてご紹介します。",
  },
];

export default function News() {
  return (
    <section id="news" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-1.5 text-sm font-medium mb-3">
              ニュース
            </div>
            <h2 className="text-3xl font-bold text-gray-900">最新情報</h2>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-1 text-sm text-[#0057a8] font-medium hover:underline">
            すべてのニュースを見る →
          </a>
        </div>

        <div className="space-y-4">
          {news.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col sm:flex-row sm:items-center gap-4 p-5 bg-gray-50 hover:bg-blue-50 rounded-xl border border-gray-100 hover:border-blue-200 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 shrink-0">
                <time className="text-sm text-gray-500 font-mono w-24">{item.date}</time>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${item.tagColor}`}>
                  {item.tag}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 group-hover:text-[#0057a8] transition-colors mb-1 truncate">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-1">{item.excerpt}</p>
              </div>
              <span className="text-gray-400 group-hover:text-[#0057a8] group-hover:translate-x-1 transition-all shrink-0">→</span>
            </article>
          ))}
        </div>

        <div className="text-center mt-6 sm:hidden">
          <a href="#" className="text-sm text-[#0057a8] font-medium">すべてのニュースを見る →</a>
        </div>
      </div>
    </section>
  );
}
