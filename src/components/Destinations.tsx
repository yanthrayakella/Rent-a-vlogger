import { MapPin, ArrowUpRight } from 'lucide-react';

const destinations = [
  {
    name: '京都',
    tag: '古都・寺院',
    desc: '清水寺から祇園、嵐山まで。四季折々の景色と路地の風情を。',
    img: 'https://images.pexels.com/photos/1673978/pexels-photo-1673978.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 12,
  },
  {
    name: '東京',
    tag: '都市・夜景',
    desc: '浅草、原宿、渋谷。賑やかな街と隠れ家カフェの両面を。',
    img: 'https://images.pexels.com/photos/40235704/pexels-photo-40235704.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 18,
  },
  {
    name: '北海道',
    tag: '大自然',
    desc: '札幌、小樽、富良野。広がる景色と絶品グルメの旅。',
    img: 'https://images.pexels.com/photos/19763329/pexels-photo-19763329.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 9,
  },
  {
    name: '沖縄',
    tag: '海・リゾート',
    desc: '那覇、石垣、宮古。青い海とゆったりした南国時間を。',
    img: 'https://images.pexels.com/photos/35600154/pexels-photo-35600154.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 7,
  },
  {
    name: '鎌倉',
    tag: '歴史・海辺',
    desc: '大仏、江ノ電、由比ガ浜。古都と湘南の風を映像で。',
    img: 'https://images.pexels.com/photos/19076640/pexels-photo-19076640.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 6,
  },
  {
    name: '金沢',
    tag: '文化・食',
    desc: '東茶屋街、兼六園、近江町市場。上品な街歩きを。',
    img: 'https://images.pexels.com/photos/34437414/pexels-photo-34437414.jpeg?auto=compress&cs=tinysrgb&w=900',
    staff: 5,
  },
];

export function Destinations() {
  return (
    <section id="destinations" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Destinations
            </p>
            <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-4xl text-balance">
              対応エリア
            </h2>
            <p className="mt-5 text-ink-600 leading-relaxed">
              各エリアには現地に住むスタッフが配置されています。
              あなたが行きたい場所の、その街を知る人と旅を。
            </p>
          </div>
          <a
            href="#reserve"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-800"
          >
            すべてのエリアを見る
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <article
              key={d.name}
              className="reveal group relative overflow-hidden rounded-3xl shadow-soft ring-1 ring-ink-200/60"
              style={{ transitionDelay: `${(i % 3) * 70}ms` }}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-200">
                  <MapPin className="h-4 w-4" />
                  {d.tag}
                </div>
                <h3 className="mt-2 font-display text-2xl font-black text-white">
                  {d.name}
                </h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                  {d.desc}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-white/70">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur">
                    スタッフ {d.staff} 名在籍
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
