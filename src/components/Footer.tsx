import { Camera, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 font-display text-xl font-black text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600">
                <Camera className="h-5 w-5" />
              </span>
              レンタル！Vlog屋さん
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              現地スタッフが同行して案内も撮影も。旅行後はプロの編集でVlogを納品する、
              一人旅を自由で鮮やかにするサービスです。
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-coral-500"
                  aria-label="SNS"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            <FooterCol
              title="サービス"
              links={[
                ['#service', 'サービス概要'],
                ['#flow', 'ご利用の流れ'],
                ['#pricing', '料金プラン'],
              ]}
            />
            <FooterCol
              title="探す"
              links={[
                ['#destinations', '対応エリア'],
                ['#staff', 'スタッフ紹介'],
                ['#faq', 'よくある質問'],
              ]}
            />
            <FooterCol
              title="ご予約"
              links={[
                ['#reserve', '予約フォーム'],
                ['#top', 'トップへ戻る'],
              ]}
            />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} レンタル！Vlog屋さん All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            現在は企画段階であり、サービス内容は今後具体化していく予定です。
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map(([href, label]) => (
          <li key={href}>
            <a href={href} className="transition-colors hover:text-white">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
