import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Film,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { StaffCarousel } from '@/components/StaffCarousel';

const destinations = [
  { name: 'Sapporo', jp: '札幌', available: true, image: 'https://images.pexels.com/photos/36464854/pexels-photo-36464854.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { name: 'Kyoto', jp: '京都', available: false, image: 'https://images.pexels.com/photos/1673978/pexels-photo-1673978.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { name: 'Tokyo', jp: '東京', available: false, image: 'https://images.pexels.com/photos/13598678/pexels-photo-13598678.jpeg?auto=compress&cs=tinysrgb&w=800' },
];

const specialTemplates = [
  { id: 'cinematic', title: 'Cinematic Japan', description: 'Slow motion, warm film tones, and sweeping moments for a movie-like travel story.', color: 'from-amber-500 via-coral-500 to-ink-900' },
  { id: 'social', title: 'Social Energy', description: 'Fast cuts, bold captions, and upbeat rhythm made for sharing your trip online.', color: 'from-teal-400 via-sky-500 to-ink-900' },
  { id: 'minimal', title: 'Quiet Journal', description: 'Soft transitions, natural sound, and calm pacing for an intimate travel diary.', color: 'from-stone-300 via-teal-700 to-ink-900' },
];

const videoFormats = [
  { id: '30s', label: '30s', name: 'Quick Reel', price: 2000 },
  { id: '1m', label: '1m', name: 'Short Story', price: 2500 },
  { id: '3m', label: '3m', name: 'Mini Vlog', price: 5000 },
  { id: '5m', label: '5m', name: 'Travel Story', price: 8000 },
  { id: '10m', label: '10m', name: 'Full Vlog', price: 10000 },
  { id: '15m', label: '15m', name: 'Cinematic Edit', price: 15000 },
  { id: '30m', label: '30m', name: 'Feature Vlog', price: 30000 },
  { id: '1h', label: '1h', name: 'Travel Film', price: 50000 },
];

const initialQuantities = Object.fromEntries(videoFormats.map((video) => [video.id, 0]));
type Quantities = Record<string, number>;
type ReserveProps = { onStaffSelect: (id: string) => void };

export function Reserve({ onStaffSelect }: ReserveProps) {
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState('Sapporo');
  const [guideDays, setGuideDays] = useState(1);
  const [photographer, setPhotographer] = useState(false);
  const [editing, setEditing] = useState<'base' | 'special'>('base');
  const [selectedTemplate, setSelectedTemplate] = useState('cinematic');
  const [quantities, setQuantities] = useState<Quantities>(initialQuantities);
  const [submitted, setSubmitted] = useState(false);

  const videoCount = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
  const videoTotal = videoFormats.reduce((sum, video) => sum + video.price * (quantities[video.id] ?? 0), 0);
  const discount = videoCount >= 5 ? 10000 : videoCount >= 3 ? 5000 : 0;
  const guideTotal = guideDays * 35000;
  const photographerTotal = photographer ? guideDays * 2000 : 0;
  const specialTotal = photographer && editing === 'special' ? 3000 : 0;
  const total = guideTotal + photographerTotal + specialTotal + videoTotal - discount;

  const quoteLines = useMemo(() => videoFormats.filter((video) => quantities[video.id] > 0), [quantities]);

  const updateQuantity = (id: string, amount: number) => {
    setQuantities((current) => ({ ...current, [id]: Math.max(0, Math.min(10, current[id] + amount)) }));
  };

  const next = () => {
    if (step === 1 && !photographer) {
      setStep(4);
      return;
    }
    setStep((current) => Math.min(4, current + 1));
  };
  const back = () => {
    if (step === 4 && !photographer) {
      setStep(1);
      return;
    }
    setStep((current) => Math.max(1, current - 1));
  };

  return (
    <section id="reserve" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(31,159,126,0.18),transparent_40%),radial-gradient(circle_at_85%_85%,rgba(251,116,68,0.18),transparent_45%)]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Plan your Japan story</p>
          <h2 className="mt-4 font-display text-3xl font-black text-ink-900 sm:text-5xl text-balance">Build your trip, your way.</h2>
          <p className="mt-5 leading-relaxed text-ink-600">日本を旅するあなたへ。ガイド、撮影、動画編集を必要な分だけ選んで、まずは目安のお見積もりを作れます。</p>
        </div>

        <div className="reveal mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            { icon: <UserRound className="h-5 w-5" />, title: 'A local point of view', text: 'A friendly guide helps you see Japan beyond the usual checklist.' },
            { icon: <Camera className="h-5 w-5" />, title: 'Memories, not homework', text: 'Add a photographer so you can stay present while your day is captured.' },
            { icon: <Film className="h-5 w-5" />, title: 'Your story, edited', text: 'Choose a ready-made mood or request a special design for your final video.' },
          ].map((item) => <div key={item.title} className="rounded-2xl bg-white/75 p-5 ring-1 ring-ink-200/70 backdrop-blur"><span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100 text-teal-700">{item.icon}</span><h3 className="mt-4 font-display text-lg font-black text-ink-900">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink-600">{item.text}</p></div>)}
        </div>

        <div className="reveal mx-auto mt-10 flex max-w-2xl items-center justify-between gap-2 rounded-2xl bg-white p-2 shadow-soft ring-1 ring-ink-200/70">
          {['Trip & guide', 'Photo & style', 'Video quantity', 'Your quote'].map((label, index) => {
            const number = index + 1;
            return <div key={label} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-center text-[11px] font-bold sm:text-xs ${step === number ? 'bg-ink-900 text-white' : step > number ? 'text-teal-700' : 'text-ink-400'}`}><span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${step > number ? 'bg-teal-100 text-teal-700' : step === number ? 'bg-white/20 text-white' : 'bg-ink-100'}`}>{step > number ? <Check className="h-3 w-3" /> : number}</span><span className="hidden sm:inline">{label}</span></div>;
          })}
        </div>

        <div className="mx-auto mt-8 max-w-4xl rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-200/60 sm:p-10">
          {submitted ? <Success onStaffSelect={onStaffSelect} /> : <>
            {step === 1 && <StepOne destination={destination} setDestination={setDestination} guideDays={guideDays} setGuideDays={setGuideDays} photographer={photographer} setPhotographer={setPhotographer} />}
            {step === 2 && <StepTwo editing={editing} setEditing={setEditing} selectedTemplate={selectedTemplate} setSelectedTemplate={setSelectedTemplate} />}
            {step === 3 && <StepThree quantities={quantities} updateQuantity={updateQuantity} videoCount={videoCount} discount={discount} />}
            {step === 4 && <Quote destination={destination} guideDays={guideDays} photographer={photographer} editing={editing} quoteLines={quoteLines} quantities={quantities} guideTotal={guideTotal} photographerTotal={photographerTotal} specialTotal={specialTotal} videoTotal={videoTotal} discount={discount} total={total} onSubmit={() => setSubmitted(true)} />}
            <div className="mt-9 flex items-center justify-between border-t border-ink-200 pt-6">
              {step > 1 ? <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-ink-600 transition hover:bg-ink-100"><ArrowLeft className="h-4 w-4" /> Back</button> : <span />}
              {step < 4 && <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-coral-500 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-coral-600">Continue <ArrowRight className="h-4 w-4" /></button>}
            </div>
          </>}
        </div>

        <StaffCarousel onSelect={onStaffSelect} />
      </div>
    </section>
  );
}

function StepOne({ destination, setDestination, guideDays, setGuideDays, photographer, setPhotographer }: { destination: string; setDestination: (value: string) => void; guideDays: number; setGuideDays: (value: number) => void; photographer: boolean; setPhotographer: (value: boolean) => void }) {
  return <div><StepHeading eyebrow="Step 1 · Trip & guide" title="What kind of support do you need?" description="Start with the essentials. A local guide is ¥35,000 per day, and you can add a photographer whenever you want your memories captured." />
    <div className="mt-8"><p className="mb-3 text-sm font-bold text-ink-800">Where are you going?</p><div className="grid gap-3 sm:grid-cols-3">{destinations.map((place) => <button key={place.name} type="button" disabled={!place.available} onClick={() => setDestination(place.name)} className={`relative overflow-hidden rounded-2xl text-left ${!place.available ? 'cursor-not-allowed grayscale' : ''} ${destination === place.name ? 'ring-2 ring-teal-600 ring-offset-2' : 'ring-1 ring-ink-200'}`}><img src={place.image} alt={place.jp} className="h-28 w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" /><div className="absolute inset-x-3 bottom-3 text-white"><p className="text-xs text-white/70">{place.jp}</p><p className="font-display text-lg font-black">{place.name}</p></div>{!place.available && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-black text-ink-800">COMING SOON</span>}</button>)}</div></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-ink-50 p-5"><div className="flex items-start justify-between"><div><p className="font-display text-lg font-black text-ink-900">Local guide</p><p className="mt-1 text-sm text-ink-500">A friendly local for your day</p></div><UserRound className="h-6 w-6 text-teal-700" /></div><p className="mt-5 font-display text-2xl font-black text-ink-900">¥35,000 <span className="text-sm font-medium text-ink-500">/ day</span></p><div className="mt-5 flex items-center justify-between rounded-xl bg-white px-3 py-2"><span className="text-sm font-semibold">Number of days</span><Counter value={guideDays} onChange={setGuideDays} min={1} max={10} /></div></div><button type="button" onClick={() => setPhotographer(!photographer)} className={`rounded-2xl p-5 text-left transition ${photographer ? 'bg-teal-900 text-white ring-2 ring-teal-500' : 'bg-ink-50 text-ink-900 hover:bg-teal-50'}`}><div className="flex items-start justify-between"><div><p className="font-display text-lg font-black">Add photographer</p><p className={`mt-1 text-sm ${photographer ? 'text-white/70' : 'text-ink-500'}`}>Capture the day while you enjoy it</p></div><Camera className={photographer ? 'h-6 w-6 text-teal-300' : 'h-6 w-6 text-teal-700'} /></div><p className="mt-5 font-display text-2xl font-black">+¥2,000 <span className={`text-sm font-medium ${photographer ? 'text-white/60' : 'text-ink-500'}`}>/ day</span></p><div className={`mt-5 flex items-center gap-2 text-xs font-bold ${photographer ? 'text-teal-200' : 'text-ink-500'}`}>{photographer ? <><Check className="h-4 w-4" /> Photographer added</> : 'Optional add-on · click to add'}</div></button></div>
  </div>;
}

function StepTwo({ editing, setEditing, selectedTemplate, setSelectedTemplate }: { editing: 'base' | 'special'; setEditing: (value: 'base' | 'special') => void; selectedTemplate: string; setSelectedTemplate: (value: string) => void }) {
  return <div>
    <StepHeading eyebrow="Step 2 · Photo & style" title="How should your video feel?" description="Choose one of our proven editing styles, or request a special design inspired by a video you love." />
    <div className="mt-9 grid gap-4 sm:grid-cols-2">
      <button type="button" onClick={() => setEditing('base')} className={`rounded-2xl p-6 text-left transition ${editing === 'base' ? 'bg-teal-900 text-white ring-2 ring-teal-500' : 'bg-ink-50 text-ink-900 ring-1 ring-ink-200 hover:bg-teal-50'}`}><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-500 text-white"><Film className="h-6 w-6" /></span>{editing === 'base' && <CheckCircle2 className="h-6 w-6 text-teal-300" />}</div><h3 className="mt-6 font-display text-xl font-black">Base templates</h3><p className={`mt-2 text-sm leading-relaxed ${editing === 'base' ? 'text-white/70' : 'text-ink-500'}`}>Our signature styles, designed for beautiful travel stories. Pick a mood later with your creator.</p><p className={`mt-5 text-sm font-bold ${editing === 'base' ? 'text-teal-200' : 'text-teal-700'}`}>Included in video editing</p></button>
      <button type="button" onClick={() => setEditing('special')} className={`rounded-2xl p-6 text-left transition ${editing === 'special' ? 'bg-coral-600 text-white ring-2 ring-coral-400' : 'bg-ink-50 text-ink-900 ring-1 ring-ink-200 hover:bg-coral-50'}`}><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-coral-400 text-white"><Sparkles className="h-6 w-6" /></span>{editing === 'special' && <CheckCircle2 className="h-6 w-6 text-coral-200" />}</div><h3 className="mt-6 font-display text-xl font-black">Special design <span className="text-sm font-bold">+¥3,000</span></h3><p className={`mt-2 text-sm leading-relaxed ${editing === 'special' ? 'text-white/75' : 'text-ink-500'}`}>Have a reference video, exact mood, or creative direction? We will shape the edit around your idea.</p><p className={`mt-5 text-sm font-bold ${editing === 'special' ? 'text-white' : 'text-coral-600'}`}>Best for a one-of-a-kind story</p></button>
    </div>
    {editing === 'special' && <div className="mt-8 rounded-2xl border border-coral-200 bg-coral-50/60 p-5"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-coral-700">Special design mood</p><h4 className="mt-1 font-display text-xl font-black text-ink-900">Choose a starting template</h4></div><Sparkles className="h-6 w-6 text-coral-500" /></div><div className="mt-5 grid gap-3 md:grid-cols-3">{specialTemplates.map((template) => <button key={template.id} type="button" onClick={() => setSelectedTemplate(template.id)} className={`overflow-hidden rounded-2xl bg-white text-left ring-1 transition hover:-translate-y-0.5 ${selectedTemplate === template.id ? 'ring-2 ring-coral-500' : 'ring-ink-200'}`}><div className={`relative h-24 bg-gradient-to-br ${template.color}`}><div className="absolute inset-0 film-grain opacity-20" />{selectedTemplate === template.id && <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white text-coral-600"><Check className="h-4 w-4" /></span>}</div><div className="p-3"><p className="font-bold text-ink-900">{template.title}</p><p className="mt-1 text-xs leading-relaxed text-ink-500">{template.description}</p></div></button>)}</div><p className="mt-4 text-xs text-coral-800">This is your starting direction. You can still share a reference video or refine the mood with your creator.</p></div>}
    <div className="mt-7 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900"><CircleHelp className="mt-0.5 h-5 w-5 shrink-0" /><p><strong>Not sure yet?</strong> Choose Base templates. Your creator will help you choose a visual direction after booking.</p></div>
  </div>;
}

function StepThree({ quantities, updateQuantity, videoCount, discount }: { quantities: Quantities; updateQuantity: (id: string, amount: number) => void; videoCount: number; discount: number }) {
  return <div><StepHeading eyebrow="Step 3 · Video quantity" title="How many videos would you like?" description="Choose the formats that fit your trip. You can order up to 10 of each, and bundles unlock a discount automatically." /><div className="mt-7 overflow-hidden rounded-2xl border border-ink-200"><div className="hidden grid-cols-[1fr_150px_170px] bg-ink-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink-500 sm:grid"><span>Format</span><span>Price / video</span><span className="text-right">Quantity</span></div>{videoFormats.map((video) => <div key={video.id} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-ink-200 px-5 py-4 last:border-0 sm:grid-cols-[1fr_150px_170px]"><div><div className="flex items-center gap-3"><span className="grid h-10 w-12 place-items-center rounded-xl bg-teal-100 font-display text-sm font-black text-teal-800">{video.label}</span><div><p className="font-bold text-ink-900">{video.name}</p><p className="text-xs text-ink-500">{video.label === '1h' ? 'Long-form travel film' : 'Edited video format'}</p></div></div></div><p className="text-sm font-bold text-ink-800">¥{video.price.toLocaleString()} <span className="font-normal text-ink-400 sm:hidden">/ video</span></p><Counter value={quantities[video.id]} onChange={(value) => updateQuantity(video.id, value - quantities[video.id])} /></div>)}</div><div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50 px-5 py-4"><p className="text-sm font-bold text-teal-900">{videoCount} {videoCount === 1 ? 'video' : 'videos'} selected</p><p className="text-sm font-bold text-teal-800">{discount > 0 ? `Bundle discount: -¥${discount.toLocaleString()}` : '3+ videos: ¥5,000 off · 5+ videos: ¥10,000 off'}</p></div></div>;
}

function Quote({ destination, guideDays, photographer, editing, quoteLines, quantities, guideTotal, photographerTotal, specialTotal, videoTotal, discount, total, onSubmit }: { destination: string; guideDays: number; photographer: boolean; editing: 'base' | 'special'; quoteLines: typeof videoFormats; quantities: Quantities; guideTotal: number; photographerTotal: number; specialTotal: number; videoTotal: number; discount: number; total: number; onSubmit: () => void }) {
  return <div><StepHeading eyebrow="Step 4 · Your estimate" title="Here is your trip estimate." description="A clear starting point for your Japan story. We will confirm the final details with you before anything is booked." /><div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]"><div className="rounded-2xl bg-ink-50 p-5 sm:p-6"><div className="flex items-center justify-between border-b border-ink-200 pb-4"><div><p className="text-xs font-bold uppercase tracking-wider text-ink-500">Trip plan</p><p className="mt-1 font-display text-xl font-black text-ink-900">{destination} · {guideDays} {guideDays === 1 ? 'day' : 'days'}</p></div><ShieldCheck className="h-7 w-7 text-teal-700" /></div><div className="space-y-3 py-5 text-sm"><Line label={`Local guide · ${guideDays} day`} value={guideTotal} /><Line label={photographer ? `Photographer · ${guideDays} day` : 'Photographer'} value={photographerTotal} muted={!photographer} /><Line label={photographer ? `${editing === 'special' ? 'Special design' : 'Base templates'}` : 'Video editing'} value={specialTotal} muted={!photographer} />{quoteLines.length > 0 ? <div className="border-t border-ink-200 pt-3">{quoteLines.map((video) => <Line key={video.id} label={`${video.label} video × ${quantities[video.id]}`} value={video.price * quantities[video.id]} />)}</div> : <p className="border-t border-ink-200 pt-3 text-xs text-ink-500">No video editing selected. You can add video formats later.</p>}{discount > 0 && <Line label="Bundle discount" value={-discount} discount />}</div><div className="border-t border-ink-300 pt-4"><div className="flex items-end justify-between"><p className="font-display text-lg font-black text-ink-900">Estimated total</p><p className="font-display text-3xl font-black text-teal-700">¥{total.toLocaleString()}</p></div><p className="mt-1 text-right text-xs text-ink-500">Tax and travel expenses may vary by location.</p></div></div><div className="rounded-2xl bg-ink-900 p-6 text-white"><p className="text-sm font-bold text-teal-200">Ready to make it real?</p><h3 className="mt-3 font-display text-2xl font-black">Find your perfect guide.</h3><p className="mt-3 text-sm leading-relaxed text-white/65">Browse creators, compare their style, and choose the person who feels right for your trip.</p><button type="button" onClick={onSubmit} className="mt-6 w-full rounded-full bg-coral-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-coral-600">See available guides <ArrowRight className="ml-1 inline h-4 w-4" /></button></div></div></div>;
}

function Success({ onStaffSelect }: { onStaffSelect: (id: string) => void }) { return <div className="flex flex-col items-center py-10 text-center"><div className="grid h-16 w-16 place-items-center rounded-full bg-teal-100 text-teal-700"><CheckCircle2 className="h-9 w-9" /></div><h3 className="mt-5 font-display text-2xl font-black text-ink-900">Your estimate is ready.</h3><p className="mt-3 max-w-sm leading-relaxed text-ink-600">Your sample quote is prepared. Explore available guides and find the right person for your Japan story.</p><button type="button" onClick={() => onStaffSelect('ayaka')} className="mt-7 inline-flex items-center gap-2 rounded-full bg-coral-500 px-6 py-3 font-bold text-white transition hover:bg-coral-600">Browse guides <ArrowRight className="h-4 w-4" /></button></div>; }
function StepHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">{eyebrow}</p><h3 className="mt-3 font-display text-2xl font-black text-ink-900 sm:text-3xl">{title}</h3><p className="mt-3 max-w-2xl leading-relaxed text-ink-600">{description}</p></div>; }
function Counter({ value, onChange, min = 0, max = 10 }: { value: number; onChange: (value: number) => void; min?: number; max?: number }) { return <div className="flex items-center justify-between gap-2 rounded-xl border border-ink-200 bg-white p-1"><button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} className="grid h-8 w-8 place-items-center rounded-lg text-ink-500 transition hover:bg-ink-100 disabled:opacity-30"><Minus className="h-4 w-4" /></button><span className="min-w-6 text-center font-display font-black text-ink-900">{value}</span><button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} className="grid h-8 w-8 place-items-center rounded-lg text-teal-700 transition hover:bg-teal-50 disabled:opacity-30"><Plus className="h-4 w-4" /></button></div>; }
function Line({ label, value, muted = false, discount = false }: { label: string; value: number; muted?: boolean; discount?: boolean }) { return <div className={`flex items-center justify-between gap-4 ${muted ? 'text-ink-400' : discount ? 'text-coral-600' : 'text-ink-700'}`}><span>{label}</span><span className="font-bold">{value === 0 ? '—' : `${value < 0 ? '-' : ''}¥${Math.abs(value).toLocaleString()}`}</span></div>; }
