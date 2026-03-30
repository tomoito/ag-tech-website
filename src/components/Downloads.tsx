const items = [
  { icon: "⬇️", label: "製品アップデート", desc: "最新バージョンへの更新ファイル" },
  { icon: "🔑", label: "ライセンスキー発行", desc: "購入済み製品のライセンス管理" },
  { icon: "🧪", label: "試用版ダウンロード", desc: "30日間無料トライアル" },
  { icon: "📚", label: "マニュアル・資料", desc: "製品ドキュメント・導入ガイド" },
];

export default function Downloads() {
  return (
    <section id="downloads" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              ダウンロードセンター
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              いつでも、<br />すぐに入手できる
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              製品のアップデート、試用版、マニュアルなど必要なファイルを
              いつでも簡単にダウンロード。会員登録不要でアクセスできます。
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-green-600 text-white rounded-full font-bold hover:bg-green-700 transition-colors"
            >
              ダウンロードページへ →
            </a>
          </div>

          {/* Right: Grid */}
          <div className="grid grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.label}
                className="group bg-gray-50 hover:bg-[#0057a8] border border-gray-200 hover:border-[#0057a8] rounded-2xl p-5 cursor-pointer transition-all duration-200"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-bold text-gray-900 group-hover:text-white text-sm mb-1">{item.label}</div>
                <div className="text-xs text-gray-500 group-hover:text-blue-200">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
