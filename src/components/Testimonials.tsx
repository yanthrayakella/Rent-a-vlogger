import { MessageSquare } from 'lucide-react';

const testimonials = [
  {
    text: '初めての一人旅でしたが、スタッフさんが話し相手になってくれて寂しさを感じませんでした。帰ってからのVlogも友達に見せびらせました！',
    name: '20代・女性',
    trip: '京都 / 2日間',
    color: 'from-teal-400 to-teal-600',
  },
  {
    text: '編集の手間がゼロなのが本当に助かる。自分でスマホを構える旅って、結局景色が見られないんですよね。おまかせして正解でした。',
    name: '30代・男性',
    trip: '北海道 / 3日間',
    color: 'from-coral-400 to-coral-600',
  },
  {
    text: '友達と旅行すると行きたい場所を妥協しがちだけど、今回は自分のペース。でもスタッフがいる安心感がありました。',
    name: '20代・女性',
    trip: '沖縄 / 3日間',
    color: 'from-teal-400 to-coral-500',
  },
  {
    text: '英語が不安でも通じるスタッフを選べたのが嬉しかった。海外から日本に来た友人の案内にも使えそうです。',
    name: '40代・男性',
    trip: '東京 / 1日',
    color: 'from-ink-400 to-teal-500',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Voices
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            ご利用いただいたお客様の声
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="reveal flex flex-col rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink-200/60 transition-all hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${(i % 2) * 70}ms` }}
            >
              <MessageSquare className="h-8 w-8 text-teal-600" />
              <blockquote className="mt-5 text-ink-700 leading-relaxed">
                「{t.text}」
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.color} font-display text-sm font-black text-white`}
                >
                  {t.name.slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-900">{t.name}</p>
                  <p className="text-xs text-ink-500">{t.trip}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
