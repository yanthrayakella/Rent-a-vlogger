import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'ライト',
    price: '29,800',
    unit: '円〜',
    hours: '4時間',
    features: [
      '現地スタッフ同行 撮影',
      '観光案込み',
      '編集済Vlog(2〜3分)',
      'データはクラウド納品',
    ],
    note: '日帰り・半日旅向け',
    featured: false,
  },
  {
    name: 'スタンダード',
    price: '59,800',
    unit: '円〜',
    hours: '8時間',
    features: [
      '現地スタッフ終日同行',
      '観光案内＋撮影',
      '編集済Vlog(5〜8分)',
      'SNS用ショート版 1本',
      'テロップ・BGM込み',
    ],
    note: '一番選ばれるプラン',
    featured: true,
  },
  {
    name: 'プレミアム',
    price: '98,000',
    unit: '円〜',
    hours: '2日間',
    features: [
      '複数日対応',
      '英語スタッフ選択可',
      '編集済Vlog(10分前後)',
      'SNSショート版 3本',
      '生データ納品オプション',
    ],
    note: '複数日にわたる旅',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Pricing
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            料金プラン
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed">
            期間・同行時間・編集内容で選べる3プラン。料金は目安で、地域や時期により変動します。
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <article
              key={p.name}
              className={`reveal relative flex flex-col rounded-3xl p-7 transition-all hover:-translate-y-1 ${
                p.featured
                  ? 'bg-ink-900 text-white shadow-card ring-2 ring-coral-500'
                  : 'bg-white text-ink-900 shadow-soft ring-1 ring-ink-200/60'
              }`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-coral-500 px-4 py-1 text-xs font-bold text-white shadow-glow">
                  人気No.1
                </span>
              )}
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-black">{p.name}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    p.featured ? 'bg-white/10 text-teal-200' : 'bg-teal-50 text-teal-700'
                  }`}
                >
                  {p.hours}
                </span>
              </div>

              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-black">{p.price}</span>
                <span className={`pb-1 text-sm ${p.featured ? 'text-white/70' : 'text-ink-500'}`}>
                  {p.unit}
                </span>
              </div>
              <p
                className={`mt-2 text-sm ${
                  p.featured ? 'text-white/65' : 'text-ink-500'
                }`}
              >
                {p.note}
              </p>

              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        p.featured ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className={p.featured ? 'text-white/85' : 'text-ink-700'}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#reserve"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                  p.featured
                    ? 'bg-coral-500 text-white hover:bg-coral-600'
                    : 'bg-ink-900 text-white hover:bg-ink-800'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                このプランで予約
              </a>
            </article>
          ))}
        </div>
        <p className="reveal mt-8 text-center text-sm text-ink-500">
          別途、地域によっては交通費を実費請求させていただく場合があります。
        </p>
      </div>
    </section>
  );
}
