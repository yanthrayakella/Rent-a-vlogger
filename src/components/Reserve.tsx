import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, CheckCircle2, ChevronRight, Loader2, MapPin, Send } from 'lucide-react';
import { StaffCarousel } from '@/components/StaffCarousel';

const destinations = [
  { name: 'Tokyo', jp: '東京', detail: '都会の熱気と、あなただけの東京', available: true, image: 'https://images.pexels.com/photos/13598685/pexels-photo-13598685.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { name: 'Kyoto', jp: '京都', detail: '四季と古都の物語を、ゆっくりと', available: false, image: 'https://images.pexels.com/photos/1673978/pexels-photo-1673978.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { name: 'Kyushu', jp: '九州', detail: '海、温泉、ローカルな旅', available: false, image: 'https://images.pexels.com/photos/37585695/pexels-photo-37585695.jpeg?auto=compress&cs=tinysrgb&w=800' },
];
const plans = ['ライト', 'スタンダード', 'プレミアム'];

type Status = 'idle' | 'loading' | 'success';
type ReserveProps = { onStaffSelect: (id: string) => void };

export function Reserve({ onStaffSelect }: ReserveProps) {
  const [destination, setDestination] = useState('Tokyo');
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', plan: 'スタンダード', date: '', notes: '' });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus('success');
  };

  return (
    <section id="reserve" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(31,159,126,0.18),transparent_40%),radial-gradient(circle_at_85%_85%,rgba(251,116,68,0.18),transparent_45%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Start your trip</p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-5xl text-balance">まずは、行き先を選ぶ。</h2>
          <p className="mt-5 leading-relaxed text-ink-600">旅をしたい場所を選んでください。Kyoto と Kyushu は近日受付開始です。</p>
        </div>

        <div className="reveal mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {destinations.map((place) => {
            const selected = destination === place.name;
            return (
              <button key={place.name} type="button" disabled={!place.available} onClick={() => setDestination(place.name)} className={`group relative overflow-hidden rounded-3xl text-left transition-all ${selected ? 'ring-2 ring-coral-500 ring-offset-4 ring-offset-ink-50' : ''} ${place.available ? 'hover:-translate-y-1 hover:shadow-card' : 'cursor-not-allowed grayscale'}`}>
                <div className="relative h-56">
                  <img src={place.image} alt={place.jp} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className={`absolute inset-0 ${place.available ? 'bg-gradient-to-t from-ink-900/90 via-ink-900/25 to-ink-900/10' : 'bg-ink-900/65'}`} />
                  {!place.available && <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-black tracking-wide text-ink-800">COMING SOON</span>}
                  {selected && <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full bg-coral-500 text-white"><Check className="h-4 w-4" /></span>}
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <p className="text-sm font-medium text-white/75">{place.jp}</p>
                    <h3 className="mt-1 font-display text-3xl font-black">{place.name}</h3>
                    <p className="mt-1 text-sm text-white/80">{place.detail}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal pt-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5 text-xs font-bold text-teal-800"><MapPin className="h-3.5 w-3.5" /> {destination} selected</span>
            <h3 className="mt-5 font-display text-3xl font-black text-ink-900">旅の相談をはじめる</h3>
            <p className="mt-4 leading-relaxed text-ink-600">ご希望を教えてください。担当チームがあなたに合うスタッフと旅のプランをご提案します。</p>
            <div className="mt-7 space-y-3 text-sm text-ink-700">
              <p className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100 text-teal-700"><CalendarDays className="h-4 w-4" /></span>希望日をもとに空き状況を確認</p>
              <p className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-coral-100 text-coral-600"><ChevronRight className="h-4 w-4" /></span>スタッフはあとから選べます</p>
            </div>
          </div>

          <form onSubmit={submit} className="reveal rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink-200/60 sm:p-9">
            {status === 'success' ? (
              <div className="flex flex-col items-center py-9 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-teal-100 text-teal-700"><CheckCircle2 className="h-9 w-9" /></div>
                <h3 className="mt-5 font-display text-2xl font-black text-ink-900">相談を受け付けました</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-ink-600">ありがとうございます。サンプル画面として受付完了しました。続けて、あなたに合うスタッフを探せます。</p>
                <button type="button" onClick={() => onStaffSelect('ayaka')} className="mt-7 inline-flex items-center gap-2 rounded-full bg-coral-500 px-6 py-3 font-bold text-white transition hover:bg-coral-600">スタッフを見る <ArrowRight className="h-4 w-4" /></button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2"><Field label="お名前" required><input required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="山田 たび子" className="form-input" /></Field><Field label="メールアドレス" required><input required type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" className="form-input" /></Field></div>
                <div className="grid gap-5 sm:grid-cols-2"><Field label="希望プラン" required><select value={form.plan} onChange={(e) => update('plan', e.target.value)} className="form-input">{plans.map((plan) => <option key={plan}>{plan}</option>)}</select></Field><Field label="希望日" required><input required type="date" value={form.date} onChange={(e) => update('date', e.target.value)} className="form-input" /></Field></div>
                <Field label="ご要望・旅のテーマ"><textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} rows={4} placeholder="例：夜の東京を撮影したい、英語対応希望など" className="form-input resize-none" /></Field>
                <button type="submit" disabled={status === 'loading'} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral-500 px-7 py-4 text-base font-bold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-coral-600 disabled:opacity-70">{status === 'loading' ? <><Loader2 className="h-5 w-5 animate-spin" />送信中…</> : <>相談を送信する <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>}</button>
                <p className="text-center text-xs text-ink-500">送信後、担当スタッフより確認メールを差し上げます。</p>
              </div>
            )}
          </form>
        </div>
        <StaffCarousel onSelect={onStaffSelect} />
      </div>
      <style>{`.form-input { width: 100%; border-radius: .875rem; border: 1px solid #d6d0c0; background: #fffdf8; padding: .75rem 1rem; font-size: .95rem; color: #1a1812; transition: box-shadow .2s, border-color .2s; } .form-input:focus { outline: none; border-color: #1f9f7e; box-shadow: 0 0 0 4px rgba(31,159,126,.15); } .form-input::placeholder { color: #b3a991; }`}</style>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-semibold text-ink-700">{label}{required && <span className="ml-1 text-coral-500">*</span>}</span>{children}</label>;
}
