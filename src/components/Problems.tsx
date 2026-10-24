import { Frown, Users2, MapPinned, ShieldAlert, Clapperboard } from 'lucide-react';

const problems = [
  {
    icon: Frown,
    title: '一人旅は寂しい',
    text: '自由だけど、ふと誰かと話したくなる瞬間があります。',
  },
  {
    icon: Users2,
    title: '友人旅は気を遣う',
    text: '行きたい場所やペースを妥協しがち。自分の旅になりにくい。',
  },
  {
    icon: MapPinned,
    title: '現地調べが面倒',
    text: '穴場スポットを自分で探す手間が、旅を削ります。',
  },
  {
    icon: ShieldAlert,
    title: '女性一人旅の不安',
    text: '安全面やトラブル対応が心配で、思い切れない。',
  },
  {
    icon: Clapperboard,
    title: '撮影編集の手間',
    text: 'せっかく撮っても、帰宅後の編集が残ります。',
  },
];

export function Problems() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-coral-600">
            The problem
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            旅をもっと自由に、もっと鮮やかに。
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed">
            旅行の思い出を映像に残したい、でも撮影や編集は面倒。
            そんな悩みを、現地スタッフが同行する新しい旅のかたちで解決します。
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {problems.map((p, i) => (
            <article
              key={p.title}
              className="reveal group rounded-2xl border border-ink-200/70 bg-white/60 p-6 text-center transition-all hover:-translate-y-1.5 hover:border-coral-300 hover:bg-white hover:shadow-card"
              style={{ transitionDelay: `${(i % 5) * 60}ms` }}
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-coral-50 text-coral-500 transition-transform group-hover:scale-110">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.text}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 flex items-center justify-center">
          <div className="flex items-center gap-3 rounded-full bg-teal-50 px-6 py-3 text-center text-sm font-semibold text-teal-800 ring-1 ring-teal-200">
            これらを、現地スタッフが同行するVlogサービスで解決します。
          </div>
        </div>
      </div>
    </section>
  );
}
