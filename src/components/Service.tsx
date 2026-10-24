import { Compass, Users, Clapperboard, Sparkles } from 'lucide-react';

const points = [
  {
    icon: Users,
    title: '現地スタッフが同行',
    text: 'その街に住むスタッフが一緒に歩き、案内もお話も。一人旅の寂しさや不安を、温かい対話で埋めます。',
  },
  {
    icon: Compass,
    title: '穴場を知り尽くしている',
    text: '観光ガイドには載らない現地ならではのスポットや豆知識を、旅のペースに合わせてご案内します。',
  },
  {
    icon: Clapperboard,
    title: '撮影もおまかせ',
    text: 'ご自身で撮る手間はゼロ。スタッフが自然なVlog映像を撮りため、あなたは旅を存分に楽しめます。',
  },
  {
    icon: Sparkles,
    title: '帰宅後も編集不要',
    text: '撮影データは自社・AIで編集。旅が終わっても、数日で完成したVlogが手元に届きます。',
  },
];

export function Service() {
  return (
    <section id="service" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            What we do
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            案内も、撮影も、編集も。
            <br className="hidden sm:block" />
            すべて私たちが引き受けます。
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed">
            「一人で自由に旅したい、でも少しだけ寂しい」「Vlogを作りたいけど撮影も編集も面倒」。
            そんな願いを叶える、新しいかたちの旅行サービスです。
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <article
              key={p.title}
              className="reveal group rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink-200/60 transition-all hover:-translate-y-2 hover:shadow-card"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-teal-100 to-teal-50 text-teal-700 ring-1 ring-teal-200 transition-transform group-hover:scale-110">
                <p.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
