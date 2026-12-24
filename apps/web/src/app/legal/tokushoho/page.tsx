export default function TokushohoPage() {
  const rows = [
    ['販売業者', '2027 Planner Studio（申請事業者名を記載）'],
    ['運営統括責任者', '代表者名を記載'],
    ['所在地', '〒000-0000 都道府県市区町村番地（請求があった場合遅滞なく開示いたします）'],
    ['電話番号', '000-0000-0000（お問い合わせはメールにて承ります）'],
    ['メールアドレス', 'support@yourdomain.jp'],
    ['販売価格', '各商品ページに税込価格（円）で表示'],
    ['商品代金以外の必要料金', 'デジタル商品のため送料はかかりません。インターネット接続料金等はお客様のご負担となります。'],
    ['お支払方法', 'PayPayオンライン決済'],
    ['お支払時期', 'ご注文確定時に即時決済されます。'],
    ['商品の引渡時期', '決済完了後、ご登録のメールアドレス宛に即時ダウンロード案内をお送りいたします。'],
    ['返品・キャンセルについて', 'デジタルコンテンツの特性上、決済完了後の返品・キャンセルはお受けできません。ファイル破損等の場合は無償で再送いたします。'],
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-2xl font-bold">特定商取引法に基づく表記</h1>
      <p className="text-xs text-stone-500">
        PayPayオンライン決済審査用の法定表示ページテンプレートです。公開前に事業者情報へ差し替えてください。
      </p>
      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <dl className="divide-y divide-stone-200 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-1 sm:grid-cols-3 p-4 gap-2">
              <dt className="font-semibold text-stone-800">{label}</dt>
              <dd className="sm:col-span-2 text-stone-600">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
