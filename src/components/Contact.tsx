export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0057a8] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            お問い合わせ
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">お気軽にご連絡ください</h2>
          <p className="text-gray-600">製品についてのご質問・ご相談は、下記フォームよりお気軽にどうぞ。</p>
        </div>

        <form className="bg-gray-50 rounded-3xl p-8 border border-gray-100 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                会社名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#0057a8] focus:ring-1 focus:ring-[#0057a8] transition"
                placeholder="株式会社○○"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                お名前 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#0057a8] focus:ring-1 focus:ring-[#0057a8] transition"
                placeholder="山田 太郎"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              メールアドレス <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#0057a8] focus:ring-1 focus:ring-[#0057a8] transition"
              placeholder="example@company.co.jp"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              お問い合わせ種別
            </label>
            <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#0057a8] focus:ring-1 focus:ring-[#0057a8] transition">
              <option value="">選択してください</option>
              <option>製品についてのご質問</option>
              <option>導入・購入のご相談</option>
              <option>テクニカルサポート</option>
              <option>その他</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              お問い合わせ内容 <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#0057a8] focus:ring-1 focus:ring-[#0057a8] transition resize-none"
              placeholder="ご質問・ご相談内容をご記入ください"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-[#0057a8] text-white rounded-xl font-bold hover:bg-[#003d7a] transition-colors text-base"
          >
            送信する
          </button>
        </form>
      </div>
    </section>
  );
}
