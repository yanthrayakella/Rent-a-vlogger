import { ArrowRight, PlayCircle, Star } from 'lucide-react';

const heroImg =
  'https://images.pexels.com/photos/20383886/pexels-photo-20383886.jpeg?auto=compress&cs=tinysrgb&w=1600';
const secondaryImg =
  'https://images.pexels.com/photos/20101684/pexels-photo-20101684.jpeg?auto=compress&cs=tinysrgb&w=900';

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="桜の下でカメラを構える旅人"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/45 to-ink-900/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 via-transparent to-transparent" />
        <div className="film-grain absolute inset-0 opacity-30" />
      </div>

      {/* Floating mini cards */}
      <div className="pointer-events-none absolute right-6 top-28 hidden lg:block">
        <div className="animate-floaty rounded-2xl bg-white/10 p-3 backdrop-blur-md ring-1 ring-white/20">
          <img
            src={secondaryImg}
            alt="撮影中のスタッフ"
            className="h-40 w-56 rounded-xl object-cover"
          />
          <p className="mt-2 px-1 text-xs font-medium text-white/80">
            スタッフが撮影中 / Kyoto
          </p>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white ring-1 ring-white/25 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-coral-400" />
            Japan travel support for locals & visitors
          </span>

          <h1 className="mt-6 font-display text-4xl font-black leading-[1.18] text-white text-balance sm:text-6xl lg:text-7xl">
            旅の思い出を、
            <br />
            <span className="gradient-text">映像</span>に残そう。
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            日本を旅する人のための、ガイド・撮影・編集サービス。
            日本人にも、海外から来る旅行者にも、現地スタッフが自然な会話と一緒に
            あなただけの旅の映像を届けます。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#reserve"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral-500 px-7 py-4 text-base font-bold text-white shadow-glow transition-all hover:-translate-y-1 hover:bg-coral-600"
            >
              Plan your Japan trip
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#flow"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-4 text-base font-semibold text-white ring-1 ring-white/25 backdrop-blur transition-all hover:bg-white/20"
            >
              <PlayCircle className="h-5 w-5" />
              サービスを見る
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-white/80">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-9 w-9 rounded-full bg-gradient-to-br from-teal-400 to-coral-400 ring-2 ring-ink-900/60"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-coral-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1">
                <span className="font-bold text-white">1,200+</span> 名が利用した旅の思い出
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink-900/40 py-3 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap px-5 text-sm font-medium text-white/70">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {['京都', '東京', '大阪', '北海道', '沖縄', '福岡', '奈良', '鎌倉', '金沢', '横浜'].map(
                (city) => (
                  <span key={city} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral-400" />
                    {city}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
