const links = {
  製品: ["データベース", "アプリ保護", "帳票作成", "ファイル比較", "開発ツール"],
  サポート: ["FAQ", "テクニカルサポート", "ユーザーガイド", "更新情報"],
  会社情報: ["会社概要", "代表メッセージ", "採用情報", "プレスリリース"],
  購入: ["オンラインショップ", "見積もり依頼", "ライセンス管理"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-[#0057a8] flex items-center justify-center">
                <span className="text-white font-black text-sm">AG</span>
              </div>
              <div className="text-white font-bold text-lg">エージーテック</div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              豊富なノウハウと卓越した先見性で、企業のITソリューションをトータルサポート。
            </p>
            <div className="flex gap-3">
              {["𝕏", "in", "▶"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-8 h-8 rounded-full bg-gray-700 hover:bg-[#0057a8] flex items-center justify-center text-xs transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 エージーテック株式会社. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-gray-300 transition-colors">利用規約</a>
            <a href="#" className="hover:text-gray-300 transition-colors">サイトマップ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
