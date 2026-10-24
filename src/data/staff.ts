export type StaffProfile = {
  id: string;
  name: string;
  initials: string;
  place: string;
  location: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  completedTrips: number;
  experience: string;
  bio: string;
  skills: string[];
  languages: string[];
  specialty: string;
  portrait: string;
  hero: string;
  work: string[];
  templates: { name: string; description: string; length: string; color: string }[];
  available: number[];
};

export const staffProfiles: StaffProfile[] = [
  {
    id: 'ayaka', name: 'Ayaka Mori', initials: 'AM', place: 'Tokyo', location: '東京・世田谷', rating: 4.98, reviews: 86, hourlyRate: 4800, completedTrips: 132,
    experience: 'Vlog撮影・編集 6年', bio: '東京の街角にある小さな物語を見つけるのが得意です。カフェ巡りから夜のネオンまで、あなたのペースで自然な一日を撮影します。', skills: ['Street Vlog', 'Food & Cafe', 'Portrait', 'Short-form'], languages: ['日本語', 'English'], specialty: '都会の空気を切り取る',
    portrait: 'https://images.pexels.com/photos/20664363/pexels-photo-20664363.jpeg?auto=compress&cs=tinysrgb&w=600', hero: 'https://images.pexels.com/photos/21628086/pexels-photo-21628086.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: ['https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/36834637/pexels-photo-36834637.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/13598685/pexels-photo-13598685.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/29580988/pexels-photo-29580988.jpeg?auto=compress&cs=tinysrgb&w=900'],
    templates: [{ name: 'Tokyo Afterglow', description: 'ネオンと会話で綴る都会の一日', length: '2〜3分', color: 'from-coral-500 to-ink-900' }, { name: 'Slow Tokyo', description: 'カフェと路地をゆっくり味わう', length: '5〜7分', color: 'from-teal-500 to-teal-900' }, { name: 'Day in Japan', description: 'SNSでシェアしやすい縦型Vlog', length: '60秒', color: 'from-amber-400 to-coral-500' }], available: [3, 5, 8, 10, 11, 15, 17, 22, 24, 26],
  },
  {
    id: 'ren', name: 'Ren Takahashi', initials: 'RT', place: 'Tokyo', location: '東京・浅草', rating: 4.96, reviews: 64, hourlyRate: 4200, completedTrips: 98,
    experience: '映像制作 8年', bio: '浅草育ち。伝統と新しいカルチャーが交差する東京を、映画のワンシーンのように残します。', skills: ['Cinematic', 'Culture', 'Night Walk', 'Drone'], languages: ['日本語', 'English', '中文'], specialty: '映画のような旅', portrait: 'https://images.pexels.com/photos/21628086/pexels-photo-21628086.jpeg?auto=compress&cs=tinysrgb&w=600', hero: 'https://images.pexels.com/photos/9040066/pexels-photo-9040066.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: ['https://images.pexels.com/photos/31713582/pexels-photo-31713582.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/5745769/pexels-photo-5745769.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/30678886/pexels-photo-30678886.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/37585695/pexels-photo-37585695.jpeg?auto=compress&cs=tinysrgb&w=900'],
    templates: [{ name: 'Old & New Tokyo', description: '浅草から渋谷まで文化を横断', length: '5〜8分', color: 'from-ink-700 to-teal-700' }, { name: 'Film Diary', description: '光と音で残す旅の日記', length: '3〜5分', color: 'from-amber-500 to-ink-900' }, { name: 'Tokyo Bites', description: '東京グルメをテンポよく', length: '90秒', color: 'from-coral-400 to-amber-500' }], available: [2, 4, 7, 9, 12, 16, 18, 21, 25, 28],
  },
  {
    id: 'mio', name: 'Mio Nakamura', initials: 'MN', place: 'Kyoto', location: '京都・東山', rating: 4.99, reviews: 110, hourlyRate: 5200, completedTrips: 164,
    experience: 'Kyoto guide & editor 7年', bio: '京都生まれ京都育ち。寺社の隠れた拝観ルートと、季節の光を活かした編集が得意です。', skills: ['Temple Walk', 'Seasonal', 'Food', 'Kimono'], languages: ['日本語', 'English'], specialty: '季節と京都を楽しむ', portrait: 'https://images.pexels.com/photos/31205498/pexels-photo-31205498.jpeg?auto=compress&cs=tinysrgb&w=600', hero: 'https://images.pexels.com/photos/17989165/pexels-photo-17989165.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: ['https://images.pexels.com/photos/1673978/pexels-photo-1673978.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/34580421/pexels-photo-34580421.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/11746372/pexels-photo-11746372.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/19076640/pexels-photo-19076640.jpeg?auto=compress&cs=tinysrgb&w=900'],
    templates: [{ name: 'Kyoto Seasons', description: '四季の色と音を丁寧に残す', length: '5〜8分', color: 'from-teal-700 to-ink-900' }, { name: 'Little Kyoto', description: '路地と甘味のかわいい旅', length: '2〜3分', color: 'from-coral-400 to-amber-300' }, { name: 'Temple Morning', description: '静かな朝の京都を一篇に', length: '60秒', color: 'from-sky-400 to-teal-600' }], available: [1, 6, 8, 13, 14, 19, 20, 23, 27, 30],
  },
  {
    id: 'sota', name: 'Sota Fujii', initials: 'SF', place: 'Kyushu', location: '福岡・糸島', rating: 4.97, reviews: 52, hourlyRate: 3900, completedTrips: 77,
    experience: 'Travel filmmaker 5年', bio: '福岡を拠点に九州を旅する映像作家。海、温泉、ローカルグルメをアクティブに巡ります。', skills: ['Nature', 'Road Trip', 'Food', 'Action'], languages: ['日本語', 'English'], specialty: '自然体のアクティブ旅', portrait: 'https://images.pexels.com/photos/2947085/pexels-photo-2947085.jpeg?auto=compress&cs=tinysrgb&w=600', hero: 'https://images.pexels.com/photos/5745769/pexels-photo-5745769.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: ['https://images.pexels.com/photos/37585695/pexels-photo-37585695.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/31713582/pexels-photo-31713582.jpeg?auto=compress&cs=tinysrgb&w=900'],
    templates: [{ name: 'Kyushu Roadtrip', description: '海沿いを走る自由な旅', length: '5〜10分', color: 'from-sky-500 to-teal-700' }, { name: 'Local Japan', description: '地元の人と食を楽しむ', length: '3〜5分', color: 'from-coral-400 to-amber-500' }, { name: 'Island Mood', description: '海と光のリール動画', length: '60秒', color: 'from-teal-400 to-sky-500' }], available: [4, 5, 9, 11, 12, 16, 18, 24, 25, 29],
  },
  {
    id: 'hana', name: 'Hana Yamada', initials: 'HY', place: 'Tokyo', location: '東京・中目黒', rating: 4.95, reviews: 41, hourlyRate: 4500, completedTrips: 69,
    experience: 'Lifestyle creator 4年', bio: 'ファッションとカフェが好き。自然な表情を引き出す、リラックスした撮影を心がけています。', skills: ['Lifestyle', 'Cafe', 'Fashion', 'Couple'], languages: ['日本語', 'English'], specialty: '自然な表情を引き出す', portrait: 'https://images.pexels.com/photos/31196771/pexels-photo-31196771.jpeg?auto=compress&cs=tinysrgb&w=600', hero: 'https://images.pexels.com/photos/5197153/pexels-photo-5197153.jpeg?auto=compress&cs=tinysrgb&w=1400',
    work: ['https://images.pexels.com/photos/33163115/pexels-photo-33163115.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/36834637/pexels-photo-36834637.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/20850167/pexels-photo-20850167.jpeg?auto=compress&cs=tinysrgb&w=900', 'https://images.pexels.com/photos/40235704/pexels-photo-40235704.jpeg?auto=compress&cs=tinysrgb&w=900'],
    templates: [{ name: 'Soft Focus', description: '柔らかい光のライフスタイル', length: '2〜4分', color: 'from-coral-300 to-rose-400' }, { name: 'Cafe Hopping', description: '東京のカフェを巡る一日', length: '3〜5分', color: 'from-amber-400 to-coral-500' }, { name: 'Best Day', description: '大切な日を華やかに', length: '60秒', color: 'from-pink-400 to-coral-500' }], available: [3, 6, 10, 13, 15, 17, 20, 22, 26, 31],
  },
];
