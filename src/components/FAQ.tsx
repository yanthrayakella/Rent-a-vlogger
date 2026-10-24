import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: '編集は本当に不要ですか？',
    a: 'はい。撮影データは自社またはAIで編集し、完成したVlogを納品します。お客様からのご要望(音楽の雰囲気・尺など)は旅中にスタッフが伺い、編集に反映されます。',
  },
  {
    q: '編集が仕上がるまでどのくらいかかりますか？',
    a: 'プランにもよりますが、基本的には旅終了後3〜7日以内に納品しております。複数日・プレミアムプランはやや日数をいただく場合があります。',
  },
  {
    q: '一人旅じゃなくても使えますか？',
    a: 'もちろん可能です。ご家族やカップル、友人同士でのご利用も歓迎しています。同行スタッフが撮影するぶん、誰もが思い出をその場で楽しめます。',
  },
  {
    q: '女性の一人旅で安全面が心配です。',
    a: 'スタッフは研修を経て採用しており、SNSで顔と実績を公開しています。事前にスタッフを選ぶことも可能ですので、ご希望のスタッフを指名できます。',
  },
  {
    q: '悪天候の場合はどうなりますか？',
    a: '雨天でも撮影可能です(雨の風情もVlogに映えます)。ただし警戒レベルの天候の場合は日程変更をご提案し、別日での振替を無料で行います。',
  },
  {
    q: '生データはもらえますか？',
    a: 'プレミアムプランではオプションで生データの納品に対応しています。それ以外のプランでも、追加料金にてご対応可能です。',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="reveal text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            FAQ
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            よくある質問
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="reveal overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-ink-200/60"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-bold text-ink-900">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-700 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-ink-600">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
