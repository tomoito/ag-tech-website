const categories = [
  {
    id: "database",
    icon: "🗄️",
    color: "from-blue-500 to-blue-700",
    badge: "bg-blue-100 text-blue-700",
    title: "データベースソリューション",
    description: "エンタープライズ向け高性能データベース管理ツール。大規模データの処理・分析を強力にサポート。",
    products: ["Actian Zen", "Actian PSQL", "Actian Vector"],
    tag: "人気No.1",
  },
  {
    id: "obfuscation",
    icon: "🔒",
    color: "from-purple-500 to-purple-700",
    badge: "bg-purple-100 text-purple-700",
    title: "アプリケーション保護",
    description: "ソースコードの難読化・改ざん防止・不正利用対策。開発資産とビジネスロジックを強固に守ります。",
    products: ["PreEmptive Protection", "DashO", "Runtime Intelligence"],
    tag: "セキュリティ",
  },
  {
    id: "reporting",
    icon: "📄",
    color: "from-green-500 to-green-700",
    badge: "bg-green-100 text-green-700",
    title: "帳票・ドキュメント作成",
    description: "複雑なレイアウトも自在に設計できる帳票ソリューション。PDFや多形式への出力に対応。",
    products: ["FastReport .NET", "FastReport VCL", "FastReport Mono"],
    tag: "生産性UP",
  },
  {
    id: "filecompare",
    icon: "🔀",
    color: "from-orange-500 to-orange-700",
    badge: "bg-orange-100 text-orange-700",
    title: "ファイル比較・マージ",
    description: "ファイルやフォルダの差分を瞬時に可視化。チーム開発でのコードレビューや変更管理を効率化。",
    products: ["Araxis Merge", "Araxis Find"],
    tag: "開発効率化",
  },
  {
    id: "devtools",
    icon: "⚙️",
    color: "from-teal-500 to-teal-700",
    badge: "bg-teal-100 text-teal-700",
    title: "開発ツール・コンポーネント",
    description: "アプリ開発を加速させる高品質なUIコンポーネントと開発支援ツール群。",
    products: ["DevExpress", "ComponentOne", "TX Text Control"],
    tag: "UI/UX",
  },
  {
    id: "cloud",
    icon: "☁️",
    color: "from-sky-500 to-sky-700",
    badge: "bg-sky-100 text-sky-700",
    title: "クラウド・インテグレーション",
    description: "クラウド移行支援からシステム連携まで、モダンなインフラ構築をトータルサポート。",
    products: ["AWS導入支援", "Azure移行", "API連携ソリューション"],
    tag: "クラウド",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0057a8] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            製品ラインナップ
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            ビジネスを加速する<br className="sm:hidden" />多彩なITソリューション
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            データベースからセキュリティ、帳票作成まで、企業のあらゆるIT課題に対応する製品をラインナップ。
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${cat.color}`} />

              <div className="p-6">
                {/* Icon + badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{cat.icon}</div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${cat.badge}`}>
                    {cat.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{cat.description}</p>

                {/* Product list */}
                <ul className="space-y-1.5 mb-5">
                  {cat.products.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0057a8] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sm text-[#0057a8] font-medium group-hover:gap-2 transition-all"
                >
                  詳細を見る
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0057a8] text-white rounded-full font-bold hover:bg-[#003d7a] transition-colors shadow-md"
          >
            全製品を見る
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
