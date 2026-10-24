import { Star, ArrowUpRight } from 'lucide-react';
import { staffProfiles } from '@/data/staff';

type StaffCarouselProps = { onSelect?: (id: string) => void };

export function StaffCarousel({ onSelect }: StaffCarouselProps) {
  const cards = [...staffProfiles, ...staffProfiles];
  return (
    <div className="mt-12 overflow-hidden">
      <div className="mb-5 flex items-end justify-between px-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Meet your creator</p>
          <h3 className="mt-2 font-display text-2xl font-black text-ink-900">人気のスタッフから選ぶ</h3>
        </div>
        <span className="hidden text-sm text-ink-500 sm:block">横にスクロールして見る</span>
      </div>
      <div className="scrollbar-none overflow-x-auto pb-3">
        <div className="flex w-max gap-4 px-1 animate-marquee-slow hover:[animation-play-state:paused]">
          {cards.map((staff, index) => (
            <button key={`${staff.id}-${index}`} type="button" onClick={() => onSelect?.(staff.id)} className="group flex w-[250px] flex-col overflow-hidden rounded-2xl bg-white text-left shadow-soft ring-1 ring-ink-200/70 transition-all hover:-translate-y-1 hover:shadow-card">
              <div className="relative h-44 overflow-hidden">
                <img src={staff.portrait} alt={staff.name} className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-ink-800">{staff.place}</span>
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink-800 transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display font-bold text-ink-900">{staff.name}</p>
                  <span className="flex items-center gap-1 text-xs font-bold text-ink-700"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{staff.rating}</span>
                </div>
                <p className="mt-1 text-xs text-ink-500">{staff.specialty}</p>
                <p className="mt-3 text-sm font-bold text-teal-700">¥{staff.hourlyRate.toLocaleString()} <span className="font-normal text-ink-500">/ 時間〜</span></p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
