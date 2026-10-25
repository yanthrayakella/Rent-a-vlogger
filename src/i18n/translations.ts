import type { Language } from './LanguageContext';

/**
 * Centralized JA/EN string dictionary. Components pick the slice they need
 * via `useLang().t` and index by key. Keys are grouped by section for
 * readability but the whole object is one flat namespace under `t`.
 *
 * Keep keys stable — components reference them directly. When adding a new
 * string, provide both `ja` and `en`.
 */
type StringPair = { ja: string; en: string };

export const translations = {
  // ── Navbar ────────────────────────────────────────────────────────────────
  nav: {
    brandPre: { ja: 'レンタル', en: 'Rental' },
    brandMark: { ja: '！', en: '!' },
    brandPost: { ja: 'Vlog屋さん', en: ' Vlog-ya' },
    links: {
      service: { ja: 'サービス', en: 'Service' },
      flow: { ja: 'ご利用の流れ', en: 'How it works' },
      destinations: { ja: '対応エリア', en: 'Destinations' },
      staff: { ja: 'スタッフ', en: 'Staff' },
      pricing: { ja: '料金', en: 'Pricing' },
      faq: { ja: 'よくある質問', en: 'FAQ' },
    },
    reserve: { ja: '予約する', en: 'Reserve' },
    menu: { ja: 'メニュー', en: 'Menu' },
    language: { ja: '言語', en: 'Language' },
    switchTo: { ja: 'English', en: '日本語' },
  },

  // ── Hero ─────────────────────────────────────────────────────────────────
  hero: {
    badge: { ja: 'Japan travel support for locals & visitors', en: 'Japan travel support for locals & visitors' },
    titleLine1: { ja: '旅の思い出を、', en: 'Turn your travels' },
    titleLine2: { ja: '映像に残そう。', en: 'into film.' },
    titleAccent: { ja: '映像', en: 'film' },
    description: {
      ja: '日本を旅する人のための、ガイド・撮影・編集サービス。日本人にも、海外から来る旅行者にも、現地スタッフが自然な会話と一緒にあなただけの旅の映像を届けます。',
      en: 'A guide, shoot, and edit service for travelers in Japan. Whether you live here or are visiting from abroad, our local staff pair easy conversation with a Vlog made just for you.',
    },
    ctaPrimary: { ja: 'Plan your Japan trip', en: 'Plan your Japan trip' },
    ctaSecondary: { ja: 'サービスを見る', en: 'See the service' },
    floatingCaption: { ja: 'スタッフが撮影中 / Kyoto', en: 'Staff filming / Kyoto' },
    altHero: { ja: '桜の下でカメラを構える旅人', en: 'Traveler framing a shot under cherry blossoms' },
    altSecondary: { ja: '撮影中のスタッフ', en: 'Staff during a shoot' },
    socialProof: { ja: '1,200+ 名が利用した旅の思い出', en: 'Travel memories for 1,200+ travelers' },
    cities: {
      '京都': { ja: '京都', en: 'Kyoto' },
      '東京': { ja: '東京', en: 'Tokyo' },
      '大阪': { ja: '大阪', en: 'Osaka' },
      '北海道': { ja: '北海道', en: 'Hokkaido' },
      '沖縄': { ja: '沖縄', en: 'Okinawa' },
      '福岡': { ja: '福岡', en: 'Fukuoka' },
      '奈良': { ja: '奈良', en: 'Nara' },
      '鎌倉': { ja: '鎌倉', en: 'Kamakura' },
      '金沢': { ja: '金沢', en: 'Kanazawa' },
      '横浜': { ja: '横浜', en: 'Yokohama' },
    } as Record<string, StringPair>,
  },

  // ── Service ───────────────────────────────────────────────────────────────
  service: {
    eyebrow: { ja: 'What we do', en: 'What we do' },
    title: { ja: '案内も、撮影も、編集も。すべて私たちが引き受けます。', en: 'Guiding, shooting, and editing — all on us.' },
    intro: {
      ja: '「一人で自由に旅したい、でも少しだけ寂しい」「Vlogを作りたいけど撮影も編集も面倒」。そんな願いを叶える、新しいかたちの旅行サービスです。',
      en: '"I want to travel freely on my own, but it gets a little lonely." "I want a Vlog, but shooting and editing are a hassle." A new kind of travel service that grants both wishes.',
    },
    points: [
      {
        title: { ja: '現地スタッフが同行', en: 'A local guide joins you' },
        text: {
          ja: 'その街に住むスタッフが一緒に歩き、案内もお話も。一人旅の寂しさや不安を、温かい対話で埋めます。',
          en: 'A guide who lives in the city walks with you, showing you around and chatting. Warm conversation fills the quiet gaps of a solo trip.',
        },
      },
      {
        title: { ja: '穴場を知り尽くしている', en: 'Knows the hidden spots' },
        text: {
          ja: '観光ガイドには載らない現地ならではのスポットや豆知識を、旅のペースに合わせてご案内します。',
          en: 'Local spots and tips you will not find in guidebooks, delivered at your own pace.',
        },
      },
      {
        title: { ja: '撮影もおまかせ', en: 'We handle the shooting' },
        text: {
          ja: 'ご自身で撮る手間はゼロ。スタッフが自然なVlog映像を撮りため、あなたは旅を存分に楽しめます。',
          en: 'No need to film it yourself. Staff capture natural Vlog footage so you can simply enjoy the trip.',
        },
      },
      {
        title: { ja: '帰宅後も編集不要', en: 'No editing after you get home' },
        text: {
          ja: '撮影データは自社・AIで編集。旅が終わっても、数日で完成したVlogが手元に届きます。',
          en: 'Our team and AI edit the footage. Days after your trip, a finished Vlog lands in your hands.',
        },
      },
    ],
  },

  // ── Problems ──────────────────────────────────────────────────────────────
  problems: {
    eyebrow: { ja: 'The problem', en: 'The problem' },
    title: { ja: '旅をもっと自由に、もっと鮮やかに。', en: 'Freer, more vivid travel.' },
    intro: {
      ja: '旅行の思い出を映像に残したい、でも撮影や編集は面倒。そんな悩みを、現地スタッフが同行する新しい旅のかたちで解決します。',
      en: 'You want your trip on film, but shooting and editing are a hassle. We solve that with a new kind of travel — a local guide by your side.',
    },
    items: [
      { title: { ja: '一人旅は寂しい', en: 'Solo travel gets lonely' }, text: { ja: '自由だけど、ふと誰かと話したくなる瞬間があります。', en: 'It is freeing, but there are moments you wish someone were there to talk to.' } },
      { title: { ja: '友人旅は気を遣う', en: 'Traveling with friends means compromise' }, text: { ja: '行きたい場所やペースを妥協しがち。自分の旅になりにくい。', en: 'You tend to compromise on where to go and the pace. It stops being your trip.' } },
      { title: { ja: '現地調べが面倒', en: 'Researching the area is a chore' }, text: { ja: '穴場スポットを自分で探す手間が、旅を削ります。', en: 'Hunting down hidden spots yourself eats into your travel time.' } },
      { title: { ja: '女性一人旅の不安', en: 'Worry on a woman\'s solo trip' }, text: { ja: '安全面やトラブル対応が心配で、思い切れない。', en: 'Safety and handling trouble hold you back from going all in.' } },
      { title: { ja: '撮影編集の手間', en: 'The burden of shooting & editing' }, text: { ja: 'せっかく撮っても、帰宅後の編集が残ります。', en: 'You shot it all, but the editing is still waiting at home.' } },
    ],
    summary: {
      ja: 'これらを、現地スタッフが同行するVlogサービスで解決します。',
      en: 'Our Vlog service with a local guide solves all of this.',
    },
  },

  // ── Flow ──────────────────────────────────────────────────────────────────
  flow: {
    eyebrow: { ja: 'How it works', en: 'How it works' },
    title: { ja: 'ご利用の流れ', en: 'How it works' },
    intro: {
      ja: '予約から納品まで、6つのステップ。難しい準備や撮影はすべてこちらで行います。',
      en: 'From booking to delivery in six steps. All the tricky prep and shooting is on us.',
    },
    stepLabel: { ja: 'STEP', en: 'STEP' },
    steps: [
      { title: { ja: '地域と旅のテーマを選ぶ', en: 'Pick a region and trip style' }, text: { ja: '行き先の地域と、ゆったり観光かアクティブかなど旅のテイストを選択。日付と一緒に予約します。', en: 'Choose a region and a trip style — relaxed sightseeing or something active — and book a date.' } },
      { title: { ja: '現地スタッフが合流', en: 'Your local guide joins' }, text: { ja: 'その街に住む担当スタッフが、待ち合わせ場所から同行。まずはカジュアルに旅の希望を聞き出します。', en: 'A guide who lives in the city meets you and tags along. They start by casually hearing what you want from the trip.' } },
      { title: { ja: '案内しながら撮影', en: 'Guiding while filming' }, text: { ja: '観光案内や豆知識、楽しい会話を交えながらスタッフが撮影。あなたは自分のペースで旅を楽しんで。', en: 'Staff film while sharing local tips and easy conversation. You enjoy the trip at your own pace.' } },
      { title: { ja: '希望をその場で共有', en: 'Share wishes on the spot' }, text: { ja: '旅の途中で聞き取ったVlogの要望をスタッフが自社に共有。撮り忘れを防ぐための仕組みです。', en: 'During the trip, staff relay your Vlog wishes back to our team — a system to make sure nothing gets missed.' } },
      { title: { ja: '自社・AIで編集', en: 'Edited by our team & AI' }, text: { ja: '撮影データは現地スタッフではなく自社の編集担当・AIが編集。テンポの良いVlogに仕上げます。', en: 'Footage is edited by our editors and AI — not the local guide — into a snappy Vlog.' } },
      { title: { ja: '完成Vlogを納品', en: 'Your finished Vlog is delivered' }, text: { ja: '数日以内に完成したVlogを旅行者に納品。SNS用の短尺バージョンもお届けします。', en: 'Within a few days, the finished Vlog is delivered to you. A short version for social is included.' } },
    ],
  },

  // ── Destinations ──────────────────────────────────────────────────────────
  destinations: {
    eyebrow: { ja: 'Destinations', en: 'Destinations' },
    title: { ja: '対応エリア', en: 'Destinations' },
    intro: {
      ja: '各エリアには現地に住むスタッフが配置されています。あなたが行きたい場所の、その街を知る人と旅を。',
      en: 'Every area has staff who live there. Travel with someone who knows the place you want to visit.',
    },
    viewAll: { ja: 'すべてのエリアを見る', en: 'See all areas' },
    staffCount: { ja: '名在籍', en: ' guides' },
    items: [
      { name: { ja: '京都', en: 'Kyoto' }, tag: { ja: '古都・寺院', en: 'Old capital · Temples' }, desc: { ja: '清水寺から祇園、嵐山まで。四季折々の景色と路地の風情を。', en: 'Kiyomizu-dera, Gion, Arashiyama. Seasonal scenery and the feel of back-alley strolls.' } },
      { name: { ja: '東京', en: 'Tokyo' }, tag: { ja: '都市・夜景', en: 'City · Night views' }, desc: { ja: '浅草、原宿、渋谷。賑やかな街と隠れ家カフェの両面を。', en: 'Asakusa, Harajuku, Shibuya. Bustling streets and tucked-away cafés.' } },
      { name: { ja: '北海道', en: 'Hokkaido' }, tag: { ja: '大自然', en: 'Great nature' }, desc: { ja: '札幌、小樽、富良野。広がる景色と絶品グルメの旅。', en: 'Sapporo, Otaru, Furano. Sweeping views and outstanding food.' } },
      { name: { ja: '沖縄', en: 'Okinawa' }, tag: { ja: '海・リゾート', en: 'Sea · Resort' }, desc: { ja: '那覇、石垣、宮古。青い海とゆったりした南国時間を。', en: 'Naha, Ishigaki, Miyako. Blue sea and unhurried island time.' } },
      { name: { ja: '鎌倉', en: 'Kamakura' }, tag: { ja: '歴史・海辺', en: 'History · Coast' }, desc: { ja: '大仏、江ノ電、由比ガ浜。古都と湘南の風を映像で。', en: 'The Great Buddha, the Enoden, Yuigahama. Old capital and Shonan breeze on film.' } },
      { name: { ja: '金沢', en: 'Kanazawa' }, tag: { ja: '文化・食', en: 'Culture · Food' }, desc: { ja: '東茶屋街、兼六園、近江町市場。上品な街歩きを。', en: 'Higashi Chaya, Kenroku-en, Omicho Market. An elegant city stroll.' } },
    ],
  },

  // ── Staff (home section) ───────────────────────────────────────────────────
  staff: {
    eyebrow: { ja: 'Our people', en: 'Our people' },
    title: { ja: 'その街を知る人と、旅をする。', en: 'Travel with someone who knows the city.' },
    intro: {
      ja: '各地域には現地に住むスタッフを配置。採用後は研修を通じてコミュニケーション、地域知識、撮影、語学を磨いています。',
      en: 'Every area has staff who live there. After hiring, they train in communication, local knowledge, shooting, and language.',
    },
    areaSuffix: { ja: '担当', en: ' guide' },
    tags: {
      englishOk: { ja: '語学：英語OK', en: 'Language: English OK' },
      gimbal: { ja: '撮影：ジンバル対応', en: 'Shooting: Gimbal-ready' },
      englishChinese: { ja: '語学：英語・中文OK', en: 'Language: English · Chinese OK' },
    },
    quote: { ja: '「このスタッフと旅したい」を叶える', en: 'Make "I want to travel with this guide" come true' },
    training: [
      { ja: '旅行者を楽しませるコミュニケーション', en: 'Communication that delights travelers' },
      { ja: '観光地と地域の豆知識', en: 'Local sightseeing knowledge and tips' },
      { ja: '撮影技術と旅中の立ち回り', en: 'Shooting skills and on-trip awareness' },
      { ja: '英語など必要に応じた語学力', en: 'Language skills like English as needed' },
    ],
    note: {
      ja: '動画編集は現地スタッフではなく自社・AIが担当。業務を分担し、編集品質を一定に保ちます。',
      en: 'Editing is handled by our team and AI — not the local guide. Splitting the work keeps edit quality consistent.',
    },
    members: [
      { name: { ja: 'アヤカ', en: 'Ayaka' }, area: { ja: '京都担当', en: 'Kyoto guide' }, bio: { ja: '京都生まれ京都育ち。寺社の隠れた拝観ルートと、抹茶の美味しい店を紹介します。', en: 'Born and raised in Kyoto. Hidden temple routes and the best matcha shops.' }, tag: 'englishOk' as const },
      { name: { ja: 'ケンタ', en: 'Kenta' }, area: { ja: '東京担当', en: 'Tokyo guide' }, bio: { ja: '下町とサブカルを往復する10年選手。ストリート撮影が得意です。', en: 'A 10-year veteran of the old downtown and subculture scene. Street shooting is my specialty.' }, tag: 'gimbal' as const },
      { name: { ja: 'ユイ', en: 'Yui' }, area: { ja: '沖縄担当', en: 'Okinawa guide' }, bio: { ja: '海が見える道ならだいたい知ってます。のんびりペースが得意です。', en: 'I know most roads with a sea view. An unhurried pace is my strength.' }, tag: 'englishChinese' as const },
    ],
  },

  // ── Pricing ───────────────────────────────────────────────────────────────
  pricing: {
    eyebrow: { ja: 'Pricing', en: 'Pricing' },
    title: { ja: '料金プラン', en: 'Pricing plans' },
    intro: {
      ja: '期間・同行時間・編集内容で選べる3プラン。料金は目安で、地域や時期により変動します。',
      en: 'Three plans by length, time, and edit. Prices are a guide and vary by region and season.',
    },
    yen: { ja: '円〜', en: 'yen~' },
    cta: { ja: 'このプランで予約', en: 'Reserve with this plan' },
    badge: { ja: '人気No.1', en: 'Most popular' },
    note: {
      ja: '別途、地域によっては交通費を実費請求させていただく場合があります。',
      en: 'Depending on the region, actual travel expenses may be billed separately.',
    },
    plans: [
      {
        name: { ja: 'ライト', en: 'Light' },
        hours: { ja: '4時間', en: '4 hours' },
        features: [
          { ja: '現地スタッフ同行 撮影', en: 'Local guide · shooting' },
          { ja: '観光案内込み', en: 'Sightseeing guidance included' },
          { ja: '編集済Vlog(2〜3分)', en: 'Edited Vlog (2–3 min)' },
          { ja: 'データはクラウド納品', en: 'Delivered via cloud' },
        ],
        note: { ja: '日帰り・半日旅向け', en: 'Day trip · half day' },
      },
      {
        name: { ja: 'スタンダード', en: 'Standard' },
        hours: { ja: '8時間', en: '8 hours' },
        features: [
          { ja: '現地スタッフ終日同行', en: 'Local guide all day' },
          { ja: '観光案内＋撮影', en: 'Sightseeing + shooting' },
          { ja: '編集済Vlog(5〜8分)', en: 'Edited Vlog (5–8 min)' },
          { ja: 'SNS用ショート版 1本', en: '1 short for social' },
          { ja: 'テロップ・BGM込み', en: 'Captions & BGM included' },
        ],
        note: { ja: '一番選ばれるプラン', en: 'The most chosen plan' },
      },
      {
        name: { ja: 'プレミアム', en: 'Premium' },
        hours: { ja: '2日間', en: '2 days' },
        features: [
          { ja: '複数日対応', en: 'Multi-day support' },
          { ja: '英語スタッフ選択可', en: 'English-speaking staff option' },
          { ja: '編集済Vlog(10分前後)', en: 'Edited Vlog (~10 min)' },
          { ja: 'SNSショート版 3本', en: '3 shorts for social' },
          { ja: '生データ納品オプション', en: 'Raw footage option' },
        ],
        note: { ja: '複数日にわたる旅', en: 'Trips over multiple days' },
      },
    ],
  },

  // ── Testimonials ──────────────────────────────────────────────────────────
  testimonials: {
    eyebrow: { ja: 'Voices', en: 'Voices' },
    title: { ja: 'ご利用いただいたお客様の声', en: 'What our travelers say' },
    items: [
      { text: { ja: '初めての一人旅でしたが、スタッフさんが話し相手になってくれて寂しさを感じませんでした。帰ってからのVlogも友達に見せびらせました！', en: 'My first solo trip, but the staff kept me company so I never felt lonely. I got to show off the Vlog to friends afterwards!' }, name: { ja: '20代・女性', en: '20s · Woman' }, trip: { ja: '京都 / 2日間', en: 'Kyoto / 2 days' } },
      { text: { ja: '編集の手間がゼロなのが本当に助かる。自分でスマホを構える旅って、結局景色が見られないんですよね。おまかせして正解でした。', en: 'Zero editing effort is a lifesaver. Trips where you hold your phone mean you never really see the scenery. Handing it off was the right call.' }, name: { ja: '30代・男性', en: '30s · Man' }, trip: { ja: '北海道 / 3日間', en: 'Hokkaido / 3 days' } },
      { text: { ja: '友達と旅行すると行きたい場所を妥協しがちだけど、今回は自分のペース。でもスタッフがいる安心感がありました。', en: 'With friends you compromise on where to go, but this time it was my pace — with the reassurance of having staff along.' }, name: { ja: '20代・女性', en: '20s · Woman' }, trip: { ja: '沖縄 / 3日間', en: 'Okinawa / 3 days' } },
      { text: { ja: '英語が不安でも通じるスタッフを選べたのが嬉しかった。海外から日本に来た友人の案内にも使えそうです。', en: 'Even with English worries, I could pick a staff member who speaks it. Feels useful for guiding friends visiting Japan from abroad too.' }, name: { ja: '40代・男性', en: '40s · Man' }, trip: { ja: '東京 / 1日', en: 'Tokyo / 1 day' } },
    ],
  },

  // ── Reserve (quote wizard) ─────────────────────────────────────────────────
  reserve: {
    eyebrow: { ja: 'Plan your Japan story', en: 'Plan your Japan story' },
    title: { ja: 'Build your trip, your way.', en: 'Build your trip, your way.' },
    intro: {
      ja: '日本を旅するあなたへ。ガイド、撮影、動画編集を必要な分だけ選んで、まずは目安のお見積もりを作れます。',
      en: 'For your Japan trip. Pick the guide, shooting, and editing you need and build a rough estimate first.',
    },
    highlights: [
      { title: { ja: 'A local point of view', en: 'A local point of view' }, text: { ja: 'A friendly guide helps you see Japan beyond the usual checklist.', en: 'A friendly guide helps you see Japan beyond the usual checklist.' } },
      { title: { ja: 'Memories, not homework', en: 'Memories, not homework' }, text: { ja: 'Add a photographer so you can stay present while your day is captured.', en: 'Add a photographer so you can stay present while your day is captured.' } },
      { title: { ja: 'Your story, edited', en: 'Your story, edited' }, text: { ja: 'Choose a ready-made mood or request a special design for your final video.', en: 'Choose a ready-made mood or request a special design for your final video.' } },
    ],
    steps: {
      trip: { ja: 'Trip & guide', en: 'Trip & guide' },
      photo: { ja: 'Photo & style', en: 'Photo & style' },
      video: { ja: 'Video quantity', en: 'Video quantity' },
      quote: { ja: 'Your quote', en: 'Your quote' },
    },
    back: { ja: 'Back', en: 'Back' },
    continue: { ja: 'Continue', en: 'Continue' },

    step1: {
      eyebrow: { ja: 'Step 1 · Trip & guide', en: 'Step 1 · Trip & guide' },
      title: { ja: 'What kind of support do you need?', en: 'What kind of support do you need?' },
      description: {
        ja: 'まずは基本から。現地ガイドは1日あたり¥35,000。思い出を残したいときは撮影スタッフを追加できます。',
        en: 'Start with the essentials. A local guide is ¥35,000 per day, and you can add a photographer whenever you want your memories captured.',
      },
      where: { ja: 'どこへ行きますか？', en: 'Where are you going?' },
      comingSoon: { ja: 'COMING SOON', en: 'COMING SOON' },
      guideTitle: { ja: 'Local guide', en: 'Local guide' },
      guideText: { ja: 'その日を彩るフレンドリーな現地ガイド', en: 'A friendly local for your day' },
      perDay: { ja: '/ day', en: '/ day' },
      numberOfDays: { ja: '日数', en: 'Number of days' },
      photographerTitle: { ja: '撮影スタッフを追加', en: 'Add photographer' },
      photographerText: { ja: 'その場を楽しみながら、一日を収録', en: 'Capture the day while you enjoy it' },
      photographerAdded: { ja: '撮影スタッフを追加しました', en: 'Photographer added' },
      optionalAddOn: { ja: 'オプション · クリックで追加', en: 'Optional add-on · click to add' },
    },

    step2: {
      eyebrow: { ja: 'Step 2 · 撮影とスタイル', en: 'Step 2 · Photo & style' },
      title: { ja: '動画をどんな雰囲気にしますか？', en: 'How should your video feel?' },
      description: {
        ja: '実績のある編集スタイルから選ぶか、お気に入りの動画を参考にした特別デザインを依頼できます。',
        en: 'Choose one of our proven editing styles, or request a special design inspired by a video you love.',
      },
      baseTitle: { ja: 'ベーステンプレート', en: 'Base templates' },
      baseText: {
        ja: '旅の物語に合わせた当社の看板スタイル。気分は撮影者と後で決められます。',
        en: 'Our signature styles, designed for beautiful travel stories. Pick a mood later with your creator.',
      },
      basePrice: { ja: '動画編集に含む', en: 'Included in video editing' },
      specialTitle: { ja: '特別デザイン +¥3,000', en: 'Special design +¥3,000' },
      specialText: {
        ja: '参考動画や具体的なイメージ、クリエイティブな方向性がありますか？その方向に沿って編集を整えます。',
        en: 'Have a reference video, exact mood, or creative direction? We will shape the edit around your idea.',
      },
      specialPrice: { ja: '世界で一つの物語に', en: 'Best for a one-of-a-kind story' },
      specialMoodLabel: { ja: 'Special design mood', en: 'Special design mood' },
      chooseTemplate: { ja: '出発点のテンプレートを選ぶ', en: 'Choose a starting template' },
      templateNote: {
        ja: 'これは出発点です。参考動画を共有したり、撮影者と雰囲気を整えることもできます。',
        en: 'This is your starting direction. You can still share a reference video or refine the mood with your creator.',
      },
      notSureLabel: { ja: 'まだ決まっていない？', en: 'Not sure yet?' },
      notSureText: {
        ja: 'ベーステンプレートを選んでください。予約後に撮影者が映像の方向性を一緒に決めます。',
        en: 'Choose Base templates. Your creator will help you choose a visual direction after booking.',
      },
    },

    step3: {
      eyebrow: { ja: 'Step 3 · 動画本数', en: 'Step 3 · Video quantity' },
      title: { ja: '動画は何本必要ですか？', en: 'How many videos would you like?' },
      description: {
        ja: '旅に合うフォーマットを選んでください。各最大10本まで注文でき、まとめると自動で割引されます。',
        en: 'Choose the formats that fit your trip. You can order up to 10 of each, and bundles unlock a discount automatically.',
      },
      colFormat: { ja: 'フォーマット', en: 'Format' },
      colPrice: { ja: '1本あたり', en: 'Price / video' },
      colQuantity: { ja: '数量', en: 'Quantity' },
      perVideo: { ja: '/ 本', en: '/ video' },
      longFormNote: { ja: '長尺トラベルフィルム', en: 'Long-form travel film' },
      formatNote: { ja: '編集済み動画フォーマット', en: 'Edited video format' },
      selectedCount: { ja: '本選択中', en: 'selected' },
      videosSingular: { ja: '本', en: 'video' },
      videosPlural: { ja: '本', en: 'videos' },
      bundleActive: { ja: 'まとめ割引：', en: 'Bundle discount: ' },
      bundleHint: { ja: '3本以上：¥5,000引 · 5本以上：¥10,000引', en: '3+ videos: ¥5,000 off · 5+ videos: ¥10,000 off' },
    },

    step4: {
      eyebrow: { ja: 'Step 4 · お見積もり', en: 'Step 4 · Your estimate' },
      title: { ja: '旅のお見積もりです。', en: 'Here is your trip estimate.' },
      description: {
        ja: '日本の旅の出発点。ご予約の前に、最終内容を一緒に確認します。',
        en: 'A clear starting point for your Japan story. We will confirm the final details with you before anything is booked.',
      },
      tripPlan: { ja: 'Trip plan', en: 'Trip plan' },
      day: { ja: '日', en: 'day' },
      days: { ja: '日', en: 'days' },
      localGuide: { ja: '現地ガイド', en: 'Local guide' },
      photographer: { ja: '撮影スタッフ', en: 'Photographer' },
      specialDesign: { ja: '特別デザイン', en: 'Special design' },
      baseTemplates: { ja: 'ベーステンプレート', en: 'Base templates' },
      videoEditing: { ja: '動画編集', en: 'Video editing' },
      videoSuffix: { ja: '動画', en: 'video' },
      noVideo: { ja: '動画編集が選択されていません。後で追加できます。', en: 'No video editing selected. You can add video formats later.' },
      bundleDiscount: { ja: 'まとめ割引', en: 'Bundle discount' },
      estimatedTotal: { ja: '概算合計', en: 'Estimated total' },
      taxNote: { ja: '税・交通費は地域により変動する場合があります。', en: 'Tax and travel expenses may vary by location.' },
      ctaTitle: { ja: '準備はできましたか？', en: 'Ready to make it real?' },
      ctaSubtitle: { ja: 'ぴったりのガイドを見つけよう。', en: 'Find your perfect guide.' },
      ctaText: { ja: 'クリエイターを比較し、あなたの旅に合う人を選びましょう。', en: 'Browse creators, compare their style, and choose the person who feels right for your trip.' },
      ctaButton: { ja: '対応ガイドを見る', en: 'See available guides' },
    },

    success: {
      title: { ja: 'お見積もりができました。', en: 'Your estimate is ready.' },
      text: { ja: 'サンプルのお見積もりを用意しました。対応ガイドを探して、あなたの日本の旅に合う人を見つけてください。', en: 'Your sample quote is prepared. Explore available guides and find the right person for your Japan story.' },
      button: { ja: 'ガイドを見る', en: 'Browse guides' },
    },

    destinations: {
      Sapporo: { ja: '札幌', en: 'Sapporo' },
      Kyoto: { ja: '京都', en: 'Kyoto' },
      Tokyo: { ja: '東京', en: 'Tokyo' },
    },

    videoFormats: [
      { name: { ja: 'Quick Reel', en: 'Quick Reel' } },
      { name: { ja: 'Short Story', en: 'Short Story' } },
      { name: { ja: 'Mini Vlog', en: 'Mini Vlog' } },
      { name: { ja: 'Travel Story', en: 'Travel Story' } },
      { name: { ja: 'Full Vlog', en: 'Full Vlog' } },
      { name: { ja: 'Cinematic Edit', en: 'Cinematic Edit' } },
      { name: { ja: 'Feature Vlog', en: 'Feature Vlog' } },
      { name: { ja: 'Travel Film', en: 'Travel Film' } },
    ],
  },

  // ── FAQ ──────────────────────────────────────────────────────────────────
  faq: {
    eyebrow: { ja: 'FAQ', en: 'FAQ' },
    title: { ja: 'よくある質問', en: 'Frequently asked questions' },
    items: [
      { q: { ja: '編集は本当に不要ですか？', en: 'Do I really not need to edit anything?' }, a: { ja: 'はい。撮影データは自社またはAIで編集し、完成したVlogを納品します。お客様からのご要望(音楽の雰囲気・尺など)は旅中にスタッフが伺い、編集に反映されます。', en: 'Correct. We or our AI edit the footage and deliver a finished Vlog. Your wishes (music mood, length, etc.) are gathered by staff during the trip and reflected in the edit.' } },
      { q: { ja: '編集が仕上がるまでどのくらいかかりますか？', en: 'How long does editing take?' }, a: { ja: 'プランにもよりますが、基本的には旅終了後3〜7日以内に納品しております。複数日・プレミアムプランはやや日数をいただく場合があります。', en: 'It varies by plan, but we generally deliver within 3–7 days after the trip. Multi-day and premium plans may take a little longer.' } },
      { q: { ja: '一人旅じゃなくても使えますか？', en: 'Can I use this outside of solo travel?' }, a: { ja: 'もちろん可能です。ご家族やカップル、友人同士でのご利用も歓迎しています。同行スタッフが撮影するぶん、誰もが思い出をその場で楽しめます。', en: 'Of course. Families, couples, and friends are all welcome. Because a staff member handles the shooting, everyone can enjoy the moment as it happens.' } },
      { q: { ja: '女性の一人旅で安全面が心配です。', en: 'I am worried about safety as a woman traveling alone.' }, a: { ja: 'スタッフは研修を経て採用しており、SNSで顔と実績を公開しています。事前にスタッフを選ぶことも可能ですので、ご希望のスタッフを指名できます。', en: 'Staff are hired after training and their faces and track records are public on social. You can choose a staff member in advance and request them by name.' } },
      { q: { ja: '悪天候の場合はどうなりますか？', en: 'What happens in bad weather?' }, a: { ja: '雨天でも撮影可能です(雨の風情もVlogに映えます)。ただし警戒レベルの天候の場合は日程変更をご提案し、別日での振替を無料で行います。', en: 'We can shoot in the rain (rain has its own charm on a Vlog). If weather reaches warning levels, we suggest a date change and reschedule for free.' } },
      { q: { ja: '生データはもらえますか？', en: 'Can I get the raw footage?' }, a: { ja: 'プレミアムプランではオプションで生データの納品に対応しています。それ以外のプランでも、追加料金にてご対応可能です。', en: 'The premium plan offers raw footage as an option. Other plans can also accommodate it for an additional fee.' } },
    ],
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    brand: { ja: 'レンタル！Vlog屋さん', en: 'Rental! Vlog-ya' },
    description: {
      ja: '現地スタッフが同行して案内も撮影も。旅行後はプロの編集でVlogを納品する、一人旅を自由で鮮やかにするサービスです。',
      en: 'A local guide shoots and guides your trip, and pros edit your Vlog afterwards. A service that makes solo travel freer and more vivid.',
    },
    socialLabel: { ja: 'SNS', en: 'Social' },
    cols: [
      {
        title: { ja: 'サービス', en: 'Service' },
        links: [
          { href: '#service', label: { ja: 'サービス概要', en: 'Service overview' } },
          { href: '#flow', label: { ja: 'ご利用の流れ', en: 'How it works' } },
          { href: '#pricing', label: { ja: '料金プラン', en: 'Pricing plans' } },
        ],
      },
      {
        title: { ja: '探す', en: 'Explore' },
        links: [
          { href: '#destinations', label: { ja: '対応エリア', en: 'Destinations' } },
          { href: '#staff', label: { ja: 'スタッフ紹介', en: 'Staff' } },
          { href: '#faq', label: { ja: 'よくある質問', en: 'FAQ' } },
        ],
      },
      {
        title: { ja: 'ご予約', en: 'Reserve' },
        links: [
          { href: '#reserve', label: { ja: '予約フォーム', en: 'Reservation form' } },
          { href: '#top', label: { ja: 'トップへ戻る', en: 'Back to top' } },
        ],
      },
    ],
    rights: { ja: 'All rights reserved.', en: 'All rights reserved.' },
    disclaimer: {
      ja: '現在は企画段階であり、サービス内容は今後具体化していく予定です。',
      en: 'Currently in the planning stage; service details will be fleshed out going forward.',
    },
  },

  // ── Marketplace ───────────────────────────────────────────────────────────
  marketplace: {
    back: { ja: '予約に戻る', en: 'Back to booking' },
    creators: { ja: 'クリエイター', en: 'creators' },
    subtitle: { ja: 'Tokyo talent marketplace', en: 'Tokyo talent marketplace' },
    eyebrow: { ja: 'Find your travel partner', en: 'Find your travel partner' },
    title: { ja: '東京の物語を、一緒に作るクリエイターを選ぶ。', en: 'Choose a creator for your Tokyo story.' },
    intro: {
      ja: '現地ガイド、映像作家、語り部を比較できます。プロフィールにはスタイル、空き状況、過去作品が含まれます。',
      en: 'Compare local guides, filmmakers, and storytellers. Every profile includes their style, availability, and previous work.',
    },
    searchPlaceholder: { ja: '名前・スタイル・スキルで検索', en: 'Search by name, style, or skill' },
    places: { all: { ja: 'すべての場所', en: 'All places' }, Tokyo: { ja: '東京', en: 'Tokyo' }, Kyoto: { ja: '京都', en: 'Kyoto' }, Kyushu: { ja: '九州', en: 'Kyushu' } },
    rates: { any: { ja: '金問わず', en: 'Any rate' } },
    sorts: { best: { ja: 'おすすめ順', en: 'Best match' }, topRated: { ja: '評価が高い順', en: 'Top rated' }, lowest: { ja: '料金が安い順', en: 'Lowest rate' } },
    rateMaxSuffix: { ja: 'まで', en: ' max' },
    filters: { ja: 'フィルター', en: 'Filters' },
    creatorsAvailable: { ja: '人のクリエイターがいます', en: 'creators available' },
    tableHeaders: { creator: { ja: 'クリエイター', en: 'Creator' }, experience: { ja: '経験・スキル', en: 'Experience & skills' }, stats: { ja: '実績', en: 'Stats' } },
    topCreator: { ja: 'トップクリエイター', en: 'Top creator' },
    reviewsSuffix: { ja: '件のレビュー', en: 'reviews' },
    trips: { ja: 'trips', en: 'trips' },
    perHour: { ja: '時間あたり', en: 'per hour' },
    moreDetails: { ja: '詳細を見る', en: 'More details' },
  },

  // ── StaffCarousel ─────────────────────────────────────────────────────────
  staffCarousel: {
    eyebrow: { ja: 'Meet your creator', en: 'Meet your creator' },
    title: { ja: '人気のスタッフから選ぶ', en: 'Choose from popular staff' },
    scrollHint: { ja: '横にスクロールして見る', en: 'Scroll sideways to see more' },
    perHourSuffix: { ja: '/ 時間〜', en: ' / hour~' },
  },

  // ── StaffDetail ───────────────────────────────────────────────────────────
  staffDetail: {
    back: { ja: 'クリエイター一覧へ', en: 'Back to creators' },
    profile: { ja: 'クリエイタープロフィール', en: 'creator profile' },
    topRatedBadge: { ja: 'トップクリエイター', en: 'Top rated creator' },
    reviewsSuffix: { ja: '件のレビュー', en: 'reviews' },
    successfulTrips: { ja: '回の成功した旅', en: 'successful trips' },
    message: { ja: 'メッセージ', en: 'Message' },
    contactPrefix: { ja: 'に連絡', en: 'Contact' },
    styleEyebrow: { ja: 'Choose your video style', en: 'Choose your video style' },
    styleTitle: { ja: 'A Vlog made your way.', en: 'A Vlog made your way.' },
    styleText: {
      ja: 'クリエイターによって見る目は違います。出発点のテンプレートを選び、旅の前に一緒に雰囲気を整えてください。',
      en: 'Every creator brings a different eye. Pick a starting template below, then refine the mood together before your trip.',
    },
    selectedStyle: { ja: '選択中のスタイル', en: 'Selected style' },
    workEyebrow: { ja: 'Selected work', en: 'Selected work' },
    workTitle: { ja: '前回の旅の物語。', en: 'Stories from previous trips.' },
    tripsCompleted: { ja: '回以上の旅を完了', en: '+ trips completed' },
    workCaption: { ja: 'Tokyo story / 2026', en: 'Tokyo story / 2026' },
    aboutEyebrowSuffix: { ja: 'について', en: '' },
    aboutTitle: { ja: 'カメラの後ろにいる人。', en: 'The person behind the camera.' },
    identityVerified: { ja: '本人確認済み', en: 'Identity verified' },
    repliesIn: { ja: '通常2時間以内に返信', en: 'Usually replies in 2 hours' },
    availabilityEyebrow: { ja: 'Availability', en: 'Availability' },
    availabilityTitle: { ja: '都合のつく日を見つける。', en: 'Find a day that works.' },
    available: { ja: '予約可能', en: 'Available' },
    unavailable: { ja: '予約不可', en: 'Unavailable' },
    weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as string[],
    months: { october: { ja: 'October 2026', en: 'October 2026' }, november: { ja: 'November 2026', en: 'November 2026' } },
    startingAt: { ja: 'Starting at', en: 'Starting at' },
    perHour: { ja: '/ hour', en: '/ hour' },
    availableOn: { ja: '10月', en: 'Available on October' },
    selectDate: { ja: '日付を下から選んでください', en: 'Select a date below' },
    availabilityNote: { ja: '旅の内容・スタイル・見積もりはメッセージで相談できます。', en: 'Send a message to discuss your trip, style, and exact quote.' },
    contactSuffix: { ja: 'に連絡', en: '' },
    noCommitment: { ja: 'コミット不要 · 無料相談', en: 'No commitment · Free consultation' },
    perks: [
      { ja: '生データ込み', en: 'Raw footage included' },
      { ja: '編集済Vlogは3〜7日でお届け', en: 'Edited Vlog delivered in 3–7 days' },
      { ja: 'スタイル相談は柔軟に', en: 'Flexible style consultation' },
    ],
    playLabel: { ja: 'Play', en: 'Play' },
  },
} as const;

/**
 * Helper to pick a localized string from a { ja, en } pair.
 */
export function pick(pair: StringPair, language: Language): string {
  return pair[language];
}

export type Translations = typeof translations;
