export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0057a8] via-[#0066cc] to-[#00a0e9] text-white">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-white/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            ITソリューション専門企業
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            豊富なノウハウと<br />
            <span className="text-yellow-300">卓越した先見性</span>で<br />
            企業のITを支える
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
            データベース・アプリ保護・帳票作成・ファイル比較など、
            企業のITソリューションをトータルサポート。
            30年以上の実績と信頼で、ビジネスの課題を解決します。
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="px-7 py-3.5 bg-white text-[#0057a8] rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg"
            >
              製品を見る
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 border-2 border-white text-white rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        </div>

        {/* Right: Stats cards */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { num: "1993", label: "年創業", icon: "🏢" },
            { num: "6", label: "製品カテゴリ", icon: "📦" },
            { num: "世界", label: "トップメーカーと提携", icon: "🤝" },
            { num: "迅速", label: "日本語サポート対応", icon: "💬" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-yellow-300">{stat.num}</div>
              <div className="text-sm text-blue-100 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-white">
          <path d="M0,40 C360,60 1080,20 1440,40 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
