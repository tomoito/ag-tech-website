const supports = [
  {
    icon: "❓",
    title: "よくある質問（FAQ）",
    desc: "製品の操作方法からトラブルシューティングまで、よくある質問をまとめました。",
    link: "FAQを見る",
    color: "border-t-blue-500",
  },
  {
    icon: "💬",
    title: "テクニカルサポート",
    desc: "専門スタッフが製品の技術的なご質問に対応。メール・電話でお気軽にお問い合わせください。",
    link: "サポートに問い合わせ",
    color: "border-t-purple-500",
  },
  {
    icon: "🎓",
    title: "ユーザーガイド",
    desc: "各製品の詳細な操作マニュアル・導入ガイドをオンラインでご覧いただけます。",
    link: "ガイドを読む",
    color: "border-t-green-500",
  },
  {
    icon: "🔔",
    title: "サポート情報・更新情報",
    desc: "セキュリティパッチ、バグフィックス、新機能リリースなどの最新情報をお届けします。",
    link: "更新情報を確認",
    color: "border-t-orange-500",
  },
];

export default function Support() {
  return (
    <section id="support" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            サポート
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            導入後も、安心の<br className="sm:hidden" />充実サポート
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            製品導入後のご不明点やトラブルも、専門スタッフが迅速に対応します。
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supports.map((s) => (
            <div
              key={s.title}
              className={`bg-white rounded-2xl shadow-sm border-t-4 ${s.color} p-6 hover:shadow-md transition-shadow`}
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{s.desc}</p>
              <a href="#" className="text-sm text-[#0057a8] font-medium hover:underline">
                {s.link} →
              </a>
            </div>
          ))}
        </div>

        {/* Contact banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0057a8] to-[#00a0e9] rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-2xl font-bold mb-2">お気軽にご相談ください</h3>
            <p className="text-blue-100">
              製品選定から導入支援まで、専門スタッフが丁寧にご対応します。
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-8 py-3.5 bg-white text-[#0057a8] rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg whitespace-nowrap"
          >
            今すぐ問い合わせる
          </a>
        </div>
      </div>
    </section>
  );
}
