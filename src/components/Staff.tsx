import { Quote } from 'lucide-react';

const staff = [
  {
    name: 'アヤカ',
    area: '京都担当',
    bio: '京都生まれ京都育ち。寺社の隠れた拝観ルートと、抹茶の美味しい店を紹介します。',
    tag: '語学：英語OK',
    img: 'https://images.pexels.com/photos/20383886/pexels-photo-20383886.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'ケンタ',
    area: '東京担当',
    bio: '下町とサブカルを往復する10年選手。ストリート撮影が得意です。',
    tag: '撮影：ジンバル対応',
    img: 'https://images.pexels.com/photos/5674663/pexels-photo-5674663.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'ユイ',
    area: '沖縄担当',
    bio: '海が見える道ならだいたい知ってます。のんびりペースが得意です。',
    tag: '語学：英語・中文OK',
    img: 'https://images.pexels.com/photos/8772423/pexels-photo-8772423.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
];

const training = [
  '旅行者を楽しませるコミュニケーション',
  '観光地と地域の豆知識',
  '撮影技術と旅中の立ち回り',
  '英語など必要に応じた語学力',
];

export function Staff() {
  return (
    <section id="staff" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-ink-900" />
      <div className="film-grain absolute inset-0 -z-10 opacity-20" />
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 20% 10%, rgba(31,159,126,0.35), transparent 45%), radial-gradient(circle at 80% 90%, rgba(251,116,68,0.25), transparent 45%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
            Our people
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-white sm:text-4xl text-balance">
            その街を知る人と、旅をする。
          </h2>
          <p className="mt-5 leading-relaxed text-white/70">
            各地域には現地に住むスタッフを配置。採用後は研修を通じてコミュニケーション、地域知識、撮影、語学を磨いています。
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {staff.map((s, i) => (
            <article
              key={s.name}
              className="reveal group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur transition-all hover:-translate-y-2 hover:bg-white/10 hover:ring-white/20"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-teal-500/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                  {s.area}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-black text-white">{s.name}</h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-200">
                    {s.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{s.bio}</p>
                <div className="mt-4 flex items-center gap-2 text-teal-300">
                  <Quote className="h-5 w-5" />
                  <span className="text-sm font-medium">
                    「このスタッフと旅したい」を叶える
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 grid gap-4 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {training.map((t, i) => (
            <div key={t} className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-500 font-display text-sm font-black text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-sm font-medium leading-relaxed text-white/85">{t}</p>
            </div>
          ))}
        </div>
        <p className="reveal mt-6 text-center text-sm text-white/55">
          動画編集は現地スタッフではなく自社・AIが担当。業務を分担し、編集品質を一定に保ちます。
        </p>
      </div>
    </section>
  );
}
