import type { Localized, LocaleRecord } from '@/i18n/LanguageContext';

/**
 * Staff profiles. Localizable text fields (bio, specialty, experience,
 * template names/descriptions, skills, languages) carry a { ja, en } pair
 * so the marketplace, carousel, and detail pages can render in either
 * language. Plain fields (id, name, images, numbers) are shared.
 */
export type StaffTemplate = {
  name: Localized<string>;
  description: Localized<string>;
  length: Localized<string>;
  color: string;
};

export type StaffProfile = {
  id: string;
  name: string;
  initials: string;
  place: string;
  /** Short location label shown in marketplace/detail. */
  location: Localized<string>;
  rating: number;
  reviews: number;
  hourlyRate: number;
  completedTrips: number;
  /** Years/role summary, e.g. "Vlog shooting & editing 6 years". */
  experience: Localized<string>;
  /** Longer bio shown on the detail page. */
  bio: Localized<string>;
  /** Skill tags. */
  skills: Localized<string>[];
  /** Languages the guide speaks. */
  languages: Localized<string>[];
  /** One-line specialty shown in cards. */
  specialty: Localized<string>;
  portrait: string;
  hero: string;
  work: string[];
  templates: StaffTemplate[];
  available: number[];
};

export const staffProfiles: StaffProfile[] = [
  {
    id: 'ayaka',
    name: 'Ayaka Mori',
    initials: 'AM',
    place: 'Tokyo',
    location: { ja: '東京・世田谷', en: 'Tokyo · Setagaya' },
    rating: 4.98,
    reviews: 86,
    hourlyRate: 4800,
    completedTrips: 132,
    experience: { ja: 'Vlog撮影・編集 6年', en: 'Vlog shooting & editing · 6 yrs' },
    bio: {
      ja: '東京の街角にある小さな物語を見つけるのが得意です。カフェ巡りから夜のネオンまで、あなたのペースで自然な一日を撮影します。',
      en: 'I love finding the small stories tucked into Tokyo streets. From café hopping to neon nights, I shoot a natural day at your pace.',
    },
    skills: [
      { ja: 'Street Vlog', en: 'Street Vlog' },
      { ja: 'Food & Cafe', en: 'Food & Cafe' },
      { ja: 'Portrait', en: 'Portrait' },
      { ja: 'Short-form', en: 'Short-form' },
    ],
    languages: [
      { ja: '日本語', en: 'Japanese' },
      { ja: 'English', en: 'English' },
    ],
    specialty: { ja: '都会の空気を切り取る', en: 'Capturing the city\'s air' },
    portrait: 'https://images.pexels.com/photos/20664363/pexels-photo-20664363.jpeg?auto=compress&cs=tinysrgb&w=600',
    hero: 'https://images.pexels.com/photos/21628086/pexels-photo-21628086.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: [
      'https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/36834637/pexels-photo-36834637.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/13598685/pexels-photo-13598685.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/29580988/pexels-photo-29580988.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    templates: [
      { name: { ja: 'Tokyo Afterglow', en: 'Tokyo Afterglow' }, description: { ja: 'ネオンと会話で綴る都会の一日', en: 'A city day told in neon and conversation' }, length: { ja: '2〜3分', en: '2–3 min' }, color: 'from-coral-500 to-ink-900' },
      { name: { ja: 'Slow Tokyo', en: 'Slow Tokyo' }, description: { ja: 'カフェと路地をゆっくり味わう', en: 'Savoring cafés and alleys, slowly' }, length: { ja: '5〜7分', en: '5–7 min' }, color: 'from-teal-500 to-teal-900' },
      { name: { ja: 'Day in Japan', en: 'Day in Japan' }, description: { ja: 'SNSでシェアしやすい縦型Vlog', en: 'A vertical Vlog built for social' }, length: { ja: '60秒', en: '60 sec' }, color: 'from-amber-400 to-coral-500' },
    ],
    available: [3, 5, 8, 10, 11, 15, 17, 22, 24, 26],
  },
  {
    id: 'ren',
    name: 'Ren Takahashi',
    initials: 'RT',
    place: 'Tokyo',
    location: { ja: '東京・浅草', en: 'Tokyo · Asakusa' },
    rating: 4.96,
    reviews: 64,
    hourlyRate: 4200,
    completedTrips: 98,
    experience: { ja: '映像制作 8年', en: 'Film production · 8 yrs' },
    bio: {
      ja: '浅草育ち。伝統と新しいカルチャーが交差する東京を、映画のワンシーンのように残します。',
      en: 'Raised in Asakusa. I preserve Tokyo — where tradition meets new culture — like a scene from a film.',
    },
    skills: [
      { ja: 'Cinematic', en: 'Cinematic' },
      { ja: 'Culture', en: 'Culture' },
      { ja: 'Night Walk', en: 'Night Walk' },
      { ja: 'Drone', en: 'Drone' },
    ],
    languages: [
      { ja: '日本語', en: 'Japanese' },
      { ja: 'English', en: 'English' },
      { ja: '中文', en: 'Chinese' },
    ],
    specialty: { ja: '映画のような旅', en: 'A cinematic trip' },
    portrait: 'https://images.pexels.com/photos/21628086/pexels-photo-21628086.jpeg?auto=compress&cs=tinysrgb&w=600',
    hero: 'https://images.pexels.com/photos/9040066/pexels-photo-9040066.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: [
      'https://images.pexels.com/photos/31713582/pexels-photo-31713582.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/5745769/pexels-photo-5745769.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/30678886/pexels-photo-30678886.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/37585695/pexels-photo-37585695.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    templates: [
      { name: { ja: 'Old & New Tokyo', en: 'Old & New Tokyo' }, description: { ja: '浅草から渋谷まで文化を横断', en: 'Cross cultures from Asakusa to Shibuya' }, length: { ja: '5〜8分', en: '5–8 min' }, color: 'from-ink-700 to-teal-700' },
      { name: { ja: 'Film Diary', en: 'Film Diary' }, description: { ja: '光と音で残す旅の日記', en: 'A travel diary kept in light and sound' }, length: { ja: '3〜5分', en: '3–5 min' }, color: 'from-amber-500 to-ink-900' },
      { name: { ja: 'Tokyo Bites', en: 'Tokyo Bites' }, description: { ja: '東京グルメをテンポよく', en: 'Tokyo food, snappy and upbeat' }, length: { ja: '90秒', en: '90 sec' }, color: 'from-coral-400 to-amber-500' },
    ],
    available: [2, 4, 7, 9, 12, 16, 18, 21, 25, 28],
  },
  {
    id: 'mio',
    name: 'Mio Nakamura',
    initials: 'MN',
    place: 'Kyoto',
    location: { ja: '京都・東山', en: 'Kyoto · Higashiyama' },
    rating: 4.99,
    reviews: 110,
    hourlyRate: 5200,
    completedTrips: 164,
    experience: { ja: 'Kyoto guide & editor 7年', en: 'Kyoto guide & editor · 7 yrs' },
    bio: {
      ja: '京都生まれ京都育ち。寺社の隠れた拝観ルートと、季節の光を活かした編集が得意です。',
      en: 'Born and raised in Kyoto. I know hidden temple routes and edit to make the most of seasonal light.',
    },
    skills: [
      { ja: 'Temple Walk', en: 'Temple Walk' },
      { ja: 'Seasonal', en: 'Seasonal' },
      { ja: 'Food', en: 'Food' },
      { ja: 'Kimono', en: 'Kimono' },
    ],
    languages: [
      { ja: '日本語', en: 'Japanese' },
      { ja: 'English', en: 'English' },
    ],
    specialty: { ja: '季節と京都を楽しむ', en: 'Enjoying Kyoto and its seasons' },
    portrait: 'https://images.pexels.com/photos/31205498/pexels-photo-31205498.jpeg?auto=compress&cs=tinysrgb&w=600',
    hero: 'https://images.pexels.com/photos/17989165/pexels-photo-17989165.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: [
      'https://images.pexels.com/photos/1673978/pexels-photo-1673978.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/34580421/pexels-photo-34580421.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/11746372/pexels-photo-11746372.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/19076640/pexels-photo-19076640.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    templates: [
      { name: { ja: 'Kyoto Seasons', en: 'Kyoto Seasons' }, description: { ja: '四季の色と音を丁寧に残す', en: 'Carefully keeping the colors and sounds of four seasons' }, length: { ja: '5〜8分', en: '5–8 min' }, color: 'from-teal-700 to-ink-900' },
      { name: { ja: 'Little Kyoto', en: 'Little Kyoto' }, description: { ja: '路地と甘味のかわいい旅', en: 'A cute trip through alleys and sweets' }, length: { ja: '2〜3分', en: '2–3 min' }, color: 'from-coral-400 to-amber-300' },
      { name: { ja: 'Temple Morning', en: 'Temple Morning' }, description: { ja: '静かな朝の京都を一篇に', en: 'A quiet Kyoto morning in one piece' }, length: { ja: '60秒', en: '60 sec' }, color: 'from-sky-400 to-teal-600' },
    ],
    available: [1, 6, 8, 13, 14, 19, 20, 23, 27, 30],
  },
  {
    id: 'sota',
    name: 'Sota Fujii',
    initials: 'SF',
    place: 'Kyushu',
    location: { ja: '福岡・糸島', en: 'Fukuoka · Itoshima' },
    rating: 4.97,
    reviews: 52,
    hourlyRate: 3900,
    completedTrips: 77,
    experience: { ja: 'Travel filmmaker 5年', en: 'Travel filmmaker · 5 yrs' },
    bio: {
      ja: '福岡を拠点に九州を旅する映像作家。海、温泉、ローカルグルメをアクティブに巡ります。',
      en: 'A filmmaker based in Fukuoka, roaming Kyushu. Sea, hot springs, and local food, covered actively.',
    },
    skills: [
      { ja: 'Nature', en: 'Nature' },
      { ja: 'Road Trip', en: 'Road Trip' },
      { ja: 'Food', en: 'Food' },
      { ja: 'Action', en: 'Action' },
    ],
    languages: [
      { ja: '日本語', en: 'Japanese' },
      { ja: 'English', en: 'English' },
    ],
    specialty: { ja: '自然体のアクティブ旅', en: 'Easygoing active travel' },
    portrait: 'https://images.pexels.com/photos/2947085/pexels-photo-2947085.jpeg?auto=compress&cs=tinysrgb&w=600',
    hero: 'https://images.pexels.com/photos/5745769/pexels-photo-5745769.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: [
      'https://images.pexels.com/photos/37585695/pexels-photo-37585695.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/31713582/pexels-photo-31713582.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    templates: [
      { name: { ja: 'Kyushu Roadtrip', en: 'Kyushu Roadtrip' }, description: { ja: '海沿いを走る自由な旅', en: 'A free road trip along the coast' }, length: { ja: '5〜10分', en: '5–10 min' }, color: 'from-sky-500 to-teal-700' },
      { name: { ja: 'Local Japan', en: 'Local Japan' }, description: { ja: '地元の人と食を楽しむ', en: 'Enjoying food with the locals' }, length: { ja: '3〜5分', en: '3–5 min' }, color: 'from-coral-400 to-amber-500' },
      { name: { ja: 'Island Mood', en: 'Island Mood' }, description: { ja: '海と光のリール動画', en: 'A reel of sea and light' }, length: { ja: '60秒', en: '60 sec' }, color: 'from-teal-400 to-sky-500' },
    ],
    available: [4, 5, 9, 11, 12, 16, 18, 24, 25, 29],
  },
  {
    id: 'hana',
    name: 'Hana Yamada',
    initials: 'HY',
    place: 'Tokyo',
    location: { ja: '東京・中目黒', en: 'Tokyo · Nakameguro' },
    rating: 4.95,
    reviews: 41,
    hourlyRate: 4500,
    completedTrips: 69,
    experience: { ja: 'Lifestyle creator 4年', en: 'Lifestyle creator · 4 yrs' },
    bio: {
      ja: 'ファッションとカフェが好き。自然な表情を引き出す、リラックスした撮影を心がけています。',
      en: 'I love fashion and cafés. I aim for relaxed shoots that bring out natural expressions.',
    },
    skills: [
      { ja: 'Lifestyle', en: 'Lifestyle' },
      { ja: 'Cafe', en: 'Cafe' },
      { ja: 'Fashion', en: 'Fashion' },
      { ja: 'Couple', en: 'Couple' },
    ],
    languages: [
      { ja: '日本語', en: 'Japanese' },
      { ja: 'English', en: 'English' },
    ],
    specialty: { ja: '自然な表情を引き出す', en: 'Bringing out natural expressions' },
    portrait: 'https://images.pexels.com/photos/31196771/pexels-photo-31196771.jpeg?auto=compress&cs=tinysrgb&w=600',
    hero: 'https://images.pexels.com/photos/5197153/pexels-photo-5197153.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: [
      'https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/36834637/pexels-photo-36834637.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/20850167/pexels-photo-20850167.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/40235704/pexels-photo-40235704.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    templates: [
      { name: { ja: 'Soft Focus', en: 'Soft Focus' }, description: { ja: '柔らかい光のライフスタイル', en: 'Soft-light lifestyle' }, length: { ja: '2〜4分', en: '2–4 min' }, color: 'from-coral-300 to-rose-400' },
      { name: { ja: 'Cafe Hopping', en: 'Cafe Hopping' }, description: { ja: '東京のカフェを巡る一日', en: 'A day hopping Tokyo cafés' }, length: { ja: '3〜5分', en: '3–5 min' }, color: 'from-amber-400 to-coral-500' },
      { name: { ja: 'Best Day', en: 'Best Day' }, description: { ja: '大切な日を華やかに', en: 'Make a special day shine' }, length: { ja: '60秒', en: '60 sec' }, color: 'from-pink-400 to-coral-500' },
    ],
    available: [3, 6, 10, 13, 15, 17, 20, 22, 26, 31],
  },
];

export type { Localized, LocaleRecord };
