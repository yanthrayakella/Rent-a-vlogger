const steps = [
  {
    no: '01',
    title: '地域と旅のテーマを選ぶ',
    text: '行き先の地域と、ゆったり観光かアクティブかなど旅のテイストを選択。日付と一緒に予約します。',
    img: 'https://images.pexels.com/photos/5197153/pexels-photo-5197153.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    no: '02',
    title: '現地スタッフが合流',
    text: 'その街に住む担当スタッフが、待ち合わせ場所から同行。まずはカジュアルに旅の希望を聞き出します。',
    img: 'https://images.pexels.com/photos/1615824/pexels-photo-1615824.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    no: '03',
    title: '案内しながら撮影',
    text: '観光案内や豆知識、楽しい会話を交えながらスタッフが撮影。あなたは自分のペースで旅を楽しんで。',
    img: 'https://images.pexels.com/photos/8772423/pexels-photo-8772423.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    no: '04',
    title: '希望をその場で共有',
    text: '旅の途中で聞き取ったVlogの要望をスタッフが自社に共有。撮り忘れを防ぐための仕組みです。',
    img: 'https://images.pexels.com/photos/5746232/pexels-photo-5746232.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    no: '05',
    title: '自社・AIで編集',
    text: '撮影データは現地スタッフではなく自社の編集担当・AIが編集。テンポの良いVlogに仕上げます。',
    img: 'https://images.pexels.com/photos/20101684/pexels-photo-20101684.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    no: '06',
    title: '完成Vlogを納品',
    text: '数日以内に完成したVlogを旅行者に納品。SNS用の短尺バージョンもお届けします。',
    img: 'https://images.pexels.com/photos/320617/pexels-photo-320617.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export function Flow() {
  return (
    <section id="flow" className="relative overflow-hidden py-24 sm:py-32">
      {/* soft backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-teal-50/60 to-ink-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            How it works
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
            ご利用の流れ
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed">
            予約から納品まで、6つのステップ。難しい準備や撮影はすべてこちらで行います。
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <article
              key={s.no}
              className="reveal group relative overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink-200/60 transition-all hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${(i % 3) * 70}ms` }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-black text-ink-900">
                  STEP {s.no}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-ink-900">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
