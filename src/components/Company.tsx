export default function Company() {
  return (
    <section id="company" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0057a8] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              会社情報
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              ITの力で、<br />
              ビジネスの可能性を広げる
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              エージーテック株式会社は、1993年の創業以来、企業向けITソリューションの提供を通じて
              多くのお客様のビジネス成長を支援してきました。
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              世界トップクラスのソフトウェアメーカーと強固なパートナーシップを結び、
              日本市場に最適化されたサポートと導入支援を提供しています。
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "設立", value: "1993年" },
                { label: "所在地", value: "東京都" },
                { label: "事業内容", value: "ソフトウェア販売・サポート" },
                { label: "パートナー数", value: "10社以上" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                  <div className="font-bold text-gray-900">{item.value}</div>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-[#0057a8] text-[#0057a8] rounded-full font-bold hover:bg-[#0057a8] hover:text-white transition-colors"
            >
              会社概要を見る →
            </a>
          </div>

          {/* Right: CEO message card */}
          <div className="bg-gradient-to-br from-[#0057a8] to-[#003d7a] rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -translate-y-10 translate-x-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-10 -translate-x-10" />

            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl mb-6">
                👤
              </div>
              <div className="text-xs text-blue-200 uppercase tracking-widest mb-2">代表取締役社長</div>
              <div className="text-xl font-bold mb-5">代表メッセージ</div>
              <blockquote className="text-blue-100 leading-relaxed text-sm italic">
                「私たちは、単なるソフトウェア販売にとどまらず、
                お客様のビジネス課題を深く理解し、
                最適なITソリューションを提案することを使命としています。
                これからも変化の激しいIT業界の最前線で、
                お客様と共に成長してまいります。」
              </blockquote>
              <div className="mt-6 pt-6 border-t border-white/20">
                <a href="#" className="text-sm text-blue-200 hover:text-white transition-colors">
                  代表メッセージ全文を読む →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
