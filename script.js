// 食品カテゴリとサブカテゴリの対応関係
const foodCategories = {
  '中華': ['四川料理', '広東料理', '北京料理', '火鍋', '焼き物'],
  '洋食': ['フランス料理', 'イタリア料理', 'ステーキ', 'ピザ', 'サラダ'],
  '和食': ['寿司', '刺身', '鉄板焼き', 'ラーメン', '居酒屋', '焼肉'],
  'ファストフード': ['ハンバーガー', 'フライドチキン', 'ピザ', 'サンドイッチ', 'ラップ']
};

// 仮想レストランデータ
const restaurants = [
  {
    id: 1,
    name: "品味軒",
    category: "中華",
    type: "四川料理",
    distance: 1.2,
    price: "1500-3000",
    priceValue: 1800,
    taste: ["辛味", "油多め"],
    calories: 650,
    rating: 4.5,
    phone: "03-1234-5678",
    address: "〒104-0061 東京都中央区銀座4-12-8",
    description: "本格四川料理店。麻辣の香りが特徴で、水煮魚や麻婆豆腐が人気。"
  },
  {
    id: 2,
    name: "麻辣江湖",
    category: "中華",
    type: "四川料理",
    distance: 2.3,
    price: "1500-3000",
    priceValue: 2200,
    taste: ["辛味", "油多め"],
    calories: 700,
    rating: 4.4,
    phone: "03-8765-4321",
    address: "〒160-0022 東京都新宿区新宿3-38-1",
    description: "本場四川料理。夫妻肺片、辣子鶏など麻辣系の料理が豊富。"
  },
  {
    id: 3,
    name: "広東点心城",
    category: "中華",
    type: "広東料理",
    distance: 1.8,
    price: "1500-3000",
    priceValue: 2000,
    taste: ["甘味", "酸味"],
    calories: 550,
    rating: 4.6,
    phone: "03-6543-2198",
    address: "〒105-0011 東京都港区芝公園4-2-8",
    description: "本格広東点心店。エビ餃子、焼売などの点心が人気。飲茶も楽しめる。"
  },
  {
    id: 4,
    name: "香港海鮮酒家",
    category: "中華",
    type: "広東料理",
    distance: 3.5,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["甘味", "酸味"],
    calories: 650,
    rating: 4.7,
    phone: "03-1122-3344",
    address: "〒106-0032 東京都港区六本木6-10-1",
    description: "高級広東海鮮料理店。新鮮な海鮮と避風塘風炒めが名物。"
  },
  {
    id: 5,
    name: "老北京ダック店",
    category: "中華",
    type: "北京料理",
    distance: 3.2,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["甘味", "油多め"],
    calories: 750,
    rating: 4.7,
    phone: "03-9988-7766",
    address: "〒111-0021 東京都台東区日本堤1-9-2",
    description: "老舗の北京ダック専門店。皮はパリッと、肉はジューシーで絶品。"
  },
  {
    id: 6,
    name: "京城風味",
    category: "中華",
    type: "北京料理",
    distance: 2.8,
    price: "1500-3000",
    priceValue: 2500,
    taste: ["甘味", "酸味"],
    calories: 600,
    rating: 4.5,
    phone: "03-5566-7788",
    address: "〒110-0001 東京都台東区谷中3-13-1",
    description: "本場北京料理店。炸醤麺や北京ダックなど本格的な味わい。"
  },
  {
    id: 7,
    name: "四川火鍋城",
    category: "中華",
    type: "火鍋",
    distance: 3.5,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["辛味", "油多め"],
    calories: 950,
    rating: 4.8,
    phone: "03-1122-3344",
    address: "〒113-0033 東京都文京区本郷1-10-12",
    description: "本格四川火鍋店。麻辣スープと清湯が選べ、具材も種類豊富。"
  },
  {
    id: 8,
    name: "海底撈 火鍋",
    category: "中華",
    type: "火鍋",
    distance: 2.5,
    price: "3000-5000",
    priceValue: 3500,
    taste: ["辛味", "油多め"],
    calories: 900,
    rating: 4.9,
    phone: "03-2233-4455",
    address: "〒150-0002 東京都渋谷区渋谷2-21-1",
    description: "有名火鍋チェーン店。サービスが良く、スープの種類も豊富。"
  },
  {
    id: 9,
    name: "東北焼き物王",
    category: "中華",
    type: "焼き物",
    distance: 1.5,
    price: "1500-3000",
    priceValue: 2000,
    taste: ["辛味", "油多め"],
    calories: 800,
    rating: 4.4,
    phone: "03-3344-5566",
    address: "〒155-0031 東京都世田谷区北沢2-1-1",
    description: "本場東北スタイルの焼き物店。ラム串、手羽先などが人気。"
  },
  {
    id: 10,
    name: "新疆ラム焼き",
    category: "中華",
    type: "焼き物",
    distance: 2.2,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["辛味", "油多め"],
    calories: 1000,
    rating: 4.6,
    phone: "03-4455-6677",
    address: "〒160-0023 東京都新宿区大久保1-1-1",
    description: "新疆風味料理店。丸焼きラムや焼き包子が名物で風味豊か。"
  },
  {
    id: 11,
    name: "金色タイム洋食レストラン",
    category: "洋食",
    type: "フランス料理",
    distance: 2.5,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["酸味", "甘味"],
    calories: 850,
    rating: 4.8,
    phone: "03-8765-4321",
    address: "〒107-0052 東京都港区南青山5-7-2",
    description: "高級フレンチレストラン。落ち着いた雰囲気で、デートやビジネスに最適。"
  },
  {
    id: 12,
    name: "パリ左岸",
    category: "洋食",
    type: "フランス料理",
    distance: 3.8,
    price: "5000+",
    priceValue: 6000,
    taste: ["酸味", "甘味"],
    calories: 950,
    rating: 4.9,
    phone: "03-9999-8888",
    address: "〒104-0061 東京都中央区銀座6-10-1",
    description: "トップクラスのフレンチレストラン。シェフはミシュラン店での経験を持つ実力派。"
  },
  {
    id: 13,
    name: "ローマ風情",
    category: "洋食",
    type: "イタリア料理",
    distance: 2.1,
    price: "3000-5000",
    priceValue: 3500,
    taste: ["酸味", "甘味"],
    calories: 800,
    rating: 4.6,
    phone: "03-1234-5678",
    address: "〒106-0032 東京都港区六本木5-1-1",
    description: "本格イタリアンレストラン。手打ちパスタやピザが人気。"
  },
  {
    id: 14,
    name: "ヴェネツィアレストラン",
    category: "洋食",
    type: "イタリア料理",
    distance: 1.7,
    price: "1500-3000",
    priceValue: 2500,
    taste: ["酸味", "甘味"],
    calories: 750,
    rating: 4.5,
    phone: "03-2345-6789",
    address: "〒105-0011 東京都港区芝5-1-1",
    description: "本格イタリアン。海鮮パスタ、ティラミスなど定番メニューが豊富。"
  },
  {
    id: 15,
    name: "ステーキハウス",
    category: "洋食",
    type: "ステーキ",
    distance: 3.2,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["甘味", "油多め"],
    calories: 900,
    rating: 4.7,
    phone: "03-3456-7890",
    address: "〒107-0052 東京都港区南青山6-1-1",
    description: "高級ステーキレストラン。オーストラリア産和牛や米国産リブなどを提供。"
  },
  {
    id: 16,
    name: "鉄板ステーキ",
    category: "洋食",
    type: "ステーキ",
    distance: 2.5,
    price: "1500-3000",
    priceValue: 2500,
    taste: ["甘味", "油多め"],
    calories: 850,
    rating: 4.4,
    phone: "03-4567-8901",
    address: "〒160-0022 東京都新宿区新宿2-1-1",
    description: "カジュアルなステーキ店。鉄板ステーキやフライドポテトが人気で、価格も良心的。"
  },
  {
    id: 17,
    name: "ミラノピザ",
    category: "洋食",
    type: "ピザ",
    distance: 2.1,
    price: "1500-3000",
    priceValue: 1800,
    taste: ["酸味", "甘味", "油多め"],
    calories: 800,
    rating: 4.3,
    phone: "03-5566-7788",
    address: "〒150-0002 東京都渋谷区渋谷1-1-1",
    description: "イタリア風ピザ専門店。薄焼きでチーズたっぷりの本格ピザを提供。"
  },
  {
    id: 18,
    name: "ローマピザ",
    category: "洋食",
    type: "ピザ",
    distance: 1.5,
    price: "1500-3000",
    priceValue: 2000,
    taste: ["酸味", "甘味", "油多め"],
    calories: 850,
    rating: 4.4,
    phone: "03-6677-8899",
    address: "〒109-0021 東京都港区東麻布1-1-1",
    description: "本場ローマスタイルのピザ店。四角い厚めの生地に具材がたっぷり。"
  },
  {
    id: 19,
    name: "ヘルシーサラダ",
    category: "洋食",
    type: "サラダ",
    distance: 1.2,
    price: "1500",
    priceValue: 1200,
    taste: ["酸味", "甘味"],
    calories: 400,
    rating: 4.5,
    phone: "03-7788-9900",
    address: "〒106-0032 東京都港区六本木3-1-1",
    description: "健康志向の軽食店。サラダやジュースなどヘルシーメニューが豊富。"
  },
  {
    id: 20,
    name: "地中海サラダ",
    category: "洋食",
    type: "サラダ",
    distance: 1.8,
    price: "1500-3000",
    priceValue: 1800,
    taste: ["酸味", "甘味"],
    calories: 450,
    rating: 4.6,
    phone: "03-8899-0011",
    address: "〒105-0011 東京都港区芝公園2-1-1",
    description: "地中海風レストラン。ギリシャサラダやフムスなど健康的な料理が揃う。"
  },
  {
    id: 21,
    name: "さくら寿司屋",
    category: "和食",
    type: "寿司",
    distance: 1.8,
    price: "1500-3000",
    priceValue: 1800,
    taste: ["酸味", "甘味"],
    calories: 550,
    rating: 4.6,
    phone: "03-6543-2198",
    address: "〒104-0061 東京都中央区銀座3-14-1",
    description: "本格和食店。新鮮な寿司と刺身を提供し、食材は毎日空輸で仕入れる。"
  },
  {
    id: 22,
    name: "東京寿司",
    category: "和食",
    type: "寿司",
    distance: 2.5,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["酸味", "甘味"],
    calories: 600,
    rating: 4.8,
    phone: "03-7654-3210",
    address: "〒105-0011 東京都港区東新橋1-1-1",
    description: "高級寿司店。有名寿司職人が手掛けるおまかせコースが人気。"
  },
  {
    id: 23,
    name: "刺身専門店",
    category: "和食",
    type: "刺身",
    distance: 2.2,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["酸味", "甘味"],
    calories: 500,
    rating: 4.7,
    phone: "03-8765-4321",
    address: "〒104-0061 東京都中央区築地4-1-1",
    description: "刺身専門店。鮪、サーモンなど、新鮮な魚介を使用した豪華な刺身盛り合わせが人気。"
  },
  {
    id: 24,
    name: "海鮮料理",
    category: "和食",
    type: "刺身",
    distance: 3.5,
    price: "5000+",
    priceValue: 6000,
    taste: ["酸味", "甘味"],
    calories: 550,
    rating: 4.9,
    phone: "03-9876-5432",
    address: "〒105-0011 東京都港区芝5-1-1",
    description: "トップクラスの海鮮料理店。北海道直送の新鮮な海鮮を使用した絶品料理を提供。"
  },
  {
    id: 25,
    name: "鉄板焼きマスター",
    category: "和食",
    type: "鉄板焼き",
    distance: 2.8,
    price: "3000-5000",
    priceValue: 4000,
    taste: ["甘味", "油多め"],
    calories: 700,
    rating: 4.6,
    phone: "03-3223-4455",
    address: "〒106-0032 東京都港区六本木4-1-1",
    description: "本格鉄板焼き店。シェフが目の前で調理し、ステーキや海鮮を豪快に焼き上げる。"
  },
  {
    id: 26,
    name: "鉄板料理",
    category: "和食",
    type: "鉄板焼き",
    distance: 3.2,
    price: "3000-5000",
    priceValue: 3500,
    taste: ["甘味", "油多め"],
    calories: 750,
    rating: 4.5,
    phone: "03-4334-5566",
    address: "〒107-0052 東京都港区南青山7-1-1",
    description: "上質な鉄板焼き料理を提供。ステーキ、海鮮、野菜など素材の味を活かした料理が人気。"
  },
  {
    id: 27,
    name: "ラーメン道場",
    category: "和食",
    type: "ラーメン",
    distance: 1.5,
    price: "1500",
    priceValue: 1200,
    taste: ["辛味", "油多め"],
    calories: 650,
    rating: 4.5,
    phone: "03-5445-6677",
    address: "〒110-0001 東京都台東区浅草1-1-1",
    description: "本格ラーメン店。豚骨、味噌など多彩なスープが人気で、コク深い味わいが魅力。"
  },
  {
    id: 28,
    name: "東京ラーメン",
    category: "和食",
    type: "ラーメン",
    distance: 1.2,
    price: "1500",
    priceValue: 1300,
    taste: ["辛味", "油多め"],
    calories: 700,
    rating: 4.4,
    phone: "03-6556-7788",
    address: "〒101-0021 東京都千代田区神田1-1-1",
    description: "正統派ラーメン店。醤油、塩などの定番ラーメンを提供し、飽きのこない味わいが好評。"
  },
  {
    id: 29,
    name: "居酒屋 花",
    category: "和食",
    type: "居酒屋",
    distance: 1.8,
    price: "1500-3000",
    priceValue: 2000,
    taste: ["甘味", "酸味"],
    calories: 600,
    rating: 4.5,
    phone: "03-7667-8899",
    address: "〒160-0022 東京都新宿区新宿3-1-1",
    description: "伝統的な居酒屋。焼き鳥、唐揚げなど定番のおつまみが揃い、気軽に楽しめる雰囲気。"
  },
  {
    id: 30,
    name: "居酒屋 月",
    category: "和食",
    type: "居酒屋",
    distance: 2.5,
    price: "1500-3000",
    priceValue: 2500,
    taste: ["甘味", "酸味"],
    calories: 650,
    rating: 4.4,
    phone: "03-8778-9900",
    address: "〒150-0002 東京都渋谷区渋谷2-1-1",
    description: "おしゃれな居酒屋。創作和食や個性的なドリンクが豊富で、若者に人気。"
  },
  {
    id: 31,
    name: "焼肉キング",
    category: "和食",
    type: "焼肉",
    distance: 2.2,
    price: "3000-5000",
    priceValue: 3500,
    taste: ["甘味", "油多め"],
    calories: 850,
    rating: 4.7,
    phone: "03-4455-6677",
    address: "〒160-0023 東京都新宿区大久保2-1-1",
    description: "本格焼肉店。高品質な肉を炭火で焼き上げ、香ばしい風味が楽しめる人気店。"
  },
  {
    id: 32,
    name: "焼肉パラダイス",
    category: "和食",
    type: "焼肉",
    distance: 3.5,
    price: "3000-5000",
    priceValue: 3000,
    taste: ["甘味", "油多め"],
    calories: 800,
    rating: 4.6,
    phone: "03-5566-7788",
    address: "〒110-0001 東京都台東区上野1-1-1",
    description: "焼肉食べ放題が楽しめる店。種類豊富な肉とサイドメニューが魅力。"
  },
  {
    id: 33,
    name: "バーガーキング",
    category: "ファストフード",
    type: "ハンバーガー",
    distance: 0.8,
    price: "1500",
    priceValue: 1200,
    taste: ["甘味", "油多め"],
    calories: 900,
    rating: 4.0,
    phone: "03-1122-3344",
    address: "〒104-0061 東京都中央区銀座1-1-1",
    description: "有名ファストフード店。ハンバーガーやポテトなど定番メニューを手軽に楽しめる。"
  },
  {
    id: 34,
    name: "マクドナルド",
    category: "ファストフード",
    type: "ハンバーガー",
    distance: 0.5,
    price: "1500",
    priceValue: 1000,
    taste: ["甘味", "油多め"],
    calories: 850,
    rating: 3.9,
    phone: "03-2233-4455",
    address: "〒105-0011 東京都港区東新橋2-1-1",
    description: "世界的なファストフードチェーン。ハンバーガーやフライドポテトが人気。"
  },
  {
    id: 35,
    name: "ケンタッキー",
    category: "ファストフード",
    type: "フライドチキン",
    distance: 1.2,
    price: "1500",
    priceValue: 1200,
    taste: ["辛味", "油多め"],
    calories: 800,
    rating: 4.1,
    phone: "03-3344-5566",
    address: "〒106-0032 東京都港区六本木1-1-1",
    description: "人気フライドチキンチェーン。オリジナルチキンやスパイシーウイングが定番。"
  },
  {
    id: 36,
    name: "チキンワールド",
    category: "ファストフード",
    type: "フライドチキン",
    distance: 1.5,
    price: "1500",
    priceValue: 1300,
    taste: ["辛味", "油多め"],
    calories: 850,
    rating: 4.2,
    phone: "03-4455-6677",
    address: "〒107-0052 東京都港区南青山1-1-1",
    description: "フライドチキン専門店。外はカリッと、中はジューシーで多彩な味付けが楽しめる。"
  },
  {
    id: 37,
    name: "ピザハット",
    category: "ファストフード",
    type: "ピザ",
    distance: 2.1,
    price: "1500-3000",
    priceValue: 2000,
    taste: ["酸味", "甘味", "油多め"],
    calories: 900,
    rating: 4.2,
    phone: "03-5566-7788",
    address: "〒150-0002 東京都渋谷区渋谷3-1-1",
    description: "有名ピザチェーン店。多彩なトッピングのピザが選べ、宅配にも対応。"
  },
  {
    id: 38,
    name: "ドミノピザ",
    category: "ファストフード",
    type: "ピザ",
    distance: 1.8,
    price: "1500-3000",
    priceValue: 1800,
    taste: ["酸味", "甘味", "油多め"],
    calories: 850,
    rating: 4.1,
    phone: "03-6677-8899",
    address: "〒160-0022 東京都新宿区新宿1-1-1",
    description: "宅配ピザチェーン。スピーディーな配達と豊富なメニューが魅力。"
  },
  {
    id: 39,
    name: "サンドイッチ工房",
    category: "ファストフード",
    type: "サンドイッチ",
    distance: 1.0,
    price: "1500",
    priceValue: 1200,
    taste: ["甘味", "酸味"],
    calories: 550,
    rating: 4.3,
    phone: "03-7788-9900",
    address: "〒101-0021 東京都千代田区丸の内1-1-1",
    description: "ヘルシー系のファストフード店。新鮮な素材を使ったサンドイッチやサラダが人気。"
  },
  {
    id: 40,
    name: "スターバックス",
    category: "ファストフード",
    type: "サンドイッチ",
    distance: 0.5,
    price: "1500",
    priceValue: 1300,
    taste: ["甘味", "酸味"],
    calories: 500,
    rating: 4.2,
    phone: "03-8899-0011",
    address: "〒104-0061 東京都中央区銀座2-1-1",
    description: "世界的なコーヒーチェーン。コーヒーと軽食が楽しめ、落ち着いた雰囲気が魅力。"
  },
  {
    id: 41,
    name: "メキシコブリトー",
    category: "ファストフード",
    type: "ラップ",
    distance: 1.9,
    price: "1500",
    priceValue: 1200,
    taste: ["辛味", "酸味"],
    calories: 600,
    rating: 4.2,
    phone: "03-9900-1122",
    address: "〒105-0011 東京都港区芝公園1-1-1",
    description: "メキシコ料理のファストフード店。ブリトーやタコスが人気でスパイシーな味わいが特徴。"
  },
  {
    id: 42,
    name: "ブリトーキング",
    category: "ファストフード",
    type: "ラップ",
    distance: 2.2,
    price: "1500",
    priceValue: 1300,
    taste: ["辛味", "酸味"],
    calories: 650,
    rating: 4.3,
    phone: "03-0011-2233",
    address: "〒106-0032 東京都港区六本木2-1-1",
    description: "メキシコ風ファストフード店。多彩なブリトーやナチョスが楽しめ、味も本格的。"
  }
];


// 存储用户的喜爱和黑名单
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let blacklist = JSON.parse(localStorage.getItem('blacklist')) || [];

// DOM元素
const filterSection = document.getElementById('filter-section');
const restaurantGrid = document.getElementById('restaurant-grid');
const randomButton = document.getElementById('random-button');
const favoritesList = document.getElementById('favorites-list');
const blacklistList = document.getElementById('blacklist-list');
const favoritesTab = document.getElementById('favorites-tab');
const blacklistTab = document.getElementById('blacklist-tab');
const resultsTab = document.getElementById('results-tab');
const tabs = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const foodCategorySelect = document.getElementById('food-category');
const foodTypeSelect = document.getElementById('food-type');

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
  loadFoodTypes();
  // 初始时不显示餐厅列表，只显示提示信息
  renderEmptyResults();
  setupEventListeners();
  updateFavoritesList();
  updateBlacklistList();
});

// 加载食物小类选项
function loadFoodTypes(category = 'all') {
  // 清空现有选项
  foodTypeSelect.innerHTML = '<option value="all">すべて</option>';
  
  if (category === 'all') {
    // 如果选择全部大类，则添加所有小类
    Object.values(foodCategories).forEach(types => {
      types.forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type;
        foodTypeSelect.appendChild(option);
      });
    });
  } else {
    // 根据选择的大类添加对应的小类
    const types = foodCategories[category] || [];
    types.forEach(type => {
      const option = document.createElement('option');
      option.value = type;
      option.textContent = type;
      foodTypeSelect.appendChild(option);
    });
  }
}

// 设置事件监听器
function setupEventListeners() {
  // 食物大类变化事件
  foodCategorySelect.addEventListener('change', () => {
    const selectedCategory = foodCategorySelect.value;
    loadFoodTypes(selectedCategory);
    applyFilters();
  });
  
  // 其他筛选条件变化事件
  document.querySelectorAll('.filter').forEach(filter => {
    if (filter !== foodCategorySelect) {
      filter.addEventListener('change', applyFilters);
    }
  });

  // 随机选择按钮
  randomButton.addEventListener('click', selectRandomRestaurant);

  // 标签切换
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // 移除所有标签的活跃状态
      tabs.forEach(t => t.classList.remove('active-tab'));
      // 隐藏所有内容
      tabContents.forEach(content => content.classList.add('hidden'));
      
      // 激活当前标签
      tab.classList.add('active-tab');
      
      // 显示对应内容
      const targetId = tab.getAttribute('data-target');
      document.getElementById(targetId).classList.remove('hidden');
    });
  });
}

// 应用筛选条件
function applyFilters() {
  // 筛选条件变化时不立即显示结果，只显示提示信息
  renderEmptyResults();
}

// 渲染餐厅列表
function renderRestaurants(restaurantsToRender) {
  restaurantGrid.innerHTML = '';

  if (restaurantsToRender.length === 0) {
    restaurantGrid.innerHTML = '<p class="no-results">条件に一致するレストランがありません。</p>';
    return;
  }

  restaurantsToRender.forEach(restaurant => {
    const isFavorite = favorites.includes(restaurant.id);
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
      <div class="restaurant-info">
        <div class="restaurant-header">
          <h3 class="restaurant-name">${restaurant.name}</h3>
          <div class="restaurant-rating">${restaurant.rating}</div>
        </div>
        <p class="restaurant-category">${restaurant.category} - ${restaurant.type}</p>
        <div class="restaurant-details">
          <span class="distance"><i class="fa fa-map-marker"></i> ${restaurant.distance}km</span>
          <span class="price"><i class="fa fa-money"></i> ${restaurant.price}日元</span>
          <span class="calories"><i class="fa fa-fire"></i> ${restaurant.calories}kcal</span>
        </div>
        <div class="restaurant-tags">
          ${restaurant.taste.map(taste => `<span class="tag">${taste}</span>`).join('')}
        </div>
      </div>
      <div class="restaurant-actions">
        <button class="details-button" data-id="${restaurant.id}">詳細</button>
        <button class="favorite-button ${isFavorite ? 'favorited' : ''}" data-id="${restaurant.id}">
          <i class="fa ${isFavorite ? 'fa-heart' : 'fa-heart-o'}"></i>
        </button>
        <button class="blacklist-button" data-id="${restaurant.id}">
          <i class="fa fa-ban"></i>
        </button>
      </div>
    `;
    restaurantGrid.appendChild(card);

    // 添加详情按钮点击事件
    card.querySelector('.details-button').addEventListener('click', () => showRestaurantDetails(restaurant));
    
    // 添加收藏按钮点击事件
    card.querySelector('.favorite-button').addEventListener('click', (e) => toggleFavorite(restaurant.id, e.currentTarget));
    
    // 添加黑名单按钮点击事件
    card.querySelector('.blacklist-button').addEventListener('click', () => toggleBlacklist(restaurant.id));
  });
}

// 显示餐厅详情
function showRestaurantDetails(restaurant) {
  const isFavorite = favorites.includes(restaurant.id);
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-button">&times;</span>
      <div class="modal-header">
        <div class="modal-header-info">
          <div class="modal-name-rating">
            <h2 class="modal-name">${restaurant.name}</h2>
            <div class="modal-rating">${restaurant.rating}</div>
          </div>
          <p class="modal-type">${restaurant.category} - ${restaurant.type}</p>
        </div>
      </div>
      <div class="modal-body">
        <p class="modal-description">${restaurant.description}</p>
        <div class="modal-details">
          <div class="detail-item">
            <i class="fa fa-map-marker"></i>
            <span>${restaurant.address}</span>
          </div>
          <div class="detail-item">
            <i class="fa fa-phone"></i>
            <span>${restaurant.phone}</span>
          </div>
          <div class="detail-item">
            <i class="fa fa-money"></i>
            <span>价格: ${restaurant.price}日元</span>
          </div>
          <div class="detail-item">
            <i class="fa fa-fire"></i>
            <span>卡路里: ${restaurant.calories}kcal</span>
          </div>
        </div>
        <div class="modal-tags">
          <span class="tag-title">口味:</span>
          ${restaurant.taste.map(taste => `<span class="tag">${taste}</span>`).join('')}
        </div>
      </div>
      <div class="modal-footer">
        <button class="modal-favorite-button ${isFavorite ? 'favorited' : ''}" data-id="${restaurant.id}">
          <i class="fa ${isFavorite ? 'fa-heart' : 'fa-heart-o'}"></i> 
          ${isFavorite ? 'お気に入りから削除' : 'お気に入り登録'}
        </button>
        <button class="modal-blacklist-button" data-id="${restaurant.id}">
          <i class="fa fa-ban"></i> ブラックリストに追加
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // 添加关闭按钮点击事件
  modal.querySelector('.close-button').addEventListener('click', () => {
    document.body.removeChild(modal);
  });

  // 添加收藏按钮点击事件
  modal.querySelector('.modal-favorite-button').addEventListener('click', (e) => {
    toggleFavorite(restaurant.id, e.currentTarget);
    e.currentTarget.innerHTML = favorites.includes(restaurant.id) ? 
      '<i class="fa fa-heart"></i> お気に入りから削除' : 
      '<i class="fa fa-heart-o"></i> お気に入り登録';
    e.currentTarget.classList.toggle('favorited');
  });

  // 添加黑名单按钮点击事件
  modal.querySelector('.modal-blacklist-button').addEventListener('click', () => {
    toggleBlacklist(restaurant.id);
    document.body.removeChild(modal);
    applyFilters();
  });

  // 点击模态框外部关闭
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

// 随机选择餐厅
function selectRandomRestaurant() {
  // 获取所有餐厅，包括黑名单中的餐厅
  const allRestaurants = restaurants.filter(restaurant => {
    const categoryFilter = document.getElementById('food-category').value;
    const typeFilter = document.getElementById('food-type').value;
    const distanceFilter = document.getElementById('distance').value;
    const priceFilter = document.getElementById('price').value;
    const tasteFilters = Array.from(document.querySelectorAll('input[name="taste"]:checked')).map(checkbox => checkbox.value);
    const caloriesFilter = document.getElementById('calories').value;

    // 应用所有筛选条件，除了黑名单
    if (categoryFilter !== 'all' && restaurant.category !== categoryFilter) return false;
    if (typeFilter !== 'all' && restaurant.type !== typeFilter) return false;
    if (distanceFilter !== 'all') {
      if (distanceFilter === '1' && restaurant.distance > 1) return false;
      if (distanceFilter === '1-3' && (restaurant.distance <= 1 || restaurant.distance > 3)) return false;
      if (distanceFilter === '3-5' && (restaurant.distance <= 3 || restaurant.distance > 5)) return false;
      if (distanceFilter === '5+' && restaurant.distance <= 5) return false;
    }
    if (priceFilter !== 'all') {
      if (priceFilter === '1500' && restaurant.priceValue > 1500) return false;
      if (priceFilter === '1500-3000' && (restaurant.priceValue < 1500 || restaurant.priceValue > 3000)) return false;
      if (priceFilter === '3000-5000' && (restaurant.priceValue < 3000 || restaurant.priceValue > 5000)) return false;
      if (priceFilter === '5000+' && restaurant.priceValue < 5000) return false;
    }
    if (tasteFilters.length > 0 && !tasteFilters.some(taste => restaurant.taste.includes(taste))) return false;
    if (caloriesFilter !== 'all') {
      const LOW_CALORIE_THRESHOLD = 600;
      if (caloriesFilter === 'low' && restaurant.calories > LOW_CALORIE_THRESHOLD) return false;
      if (caloriesFilter === 'high' && restaurant.calories <= LOW_CALORIE_THRESHOLD) return false;
    }
    return true;
  });
  
  // 显示符合条件的餐厅列表
  const filteredRestaurants = allRestaurants.filter(restaurant => !blacklist.includes(restaurant.id));
  renderRestaurants(filteredRestaurants);
  
  if (allRestaurants.length === 0) {
    alert('条件に一致するレストランがありません');
    return;
  }

  // 根据收藏和黑名单状态调整权重
  const weightedRestaurants = [];
  allRestaurants.forEach(restaurant => {
    let weight = 1; // 默认权重
    
    // 收藏的餐厅权重增加
    if (favorites.includes(restaurant.id)) {
      weight = 5; // 收藏餐厅权重为5
    }
    // 黑名单的餐厅权重降低
    else if (blacklist.includes(restaurant.id)) {
      weight = 0.2; // 黑名单餐厅权重为0.2
    }
    
    // 根据权重添加到加权数组
    if (weight >= 1) {
      // 权重为整数时，直接添加多次
      for (let i = 0; i < weight; i++) {
        weightedRestaurants.push(restaurant);
      }
    } else {
      // 权重小于1时，使用随机概率决定是否添加
      if (Math.random() < weight) {
        weightedRestaurants.push(restaurant);
      }
    }
  });

  // 如果加权数组为空（可能所有餐厅都是黑名单且随机未选中），则从所有符合条件的餐厅中随机选择
  let selectedRestaurant;
  if (weightedRestaurants.length > 0) {
    const randomIndex = Math.floor(Math.random() * weightedRestaurants.length);
    selectedRestaurant = weightedRestaurants[randomIndex];
  } else {
    const randomIndex = Math.floor(Math.random() * allRestaurants.length);
    selectedRestaurant = allRestaurants[randomIndex];
  }

  // 显示选中的餐厅（只显示选中的餐厅卡片）
  renderSelectedRestaurant(selectedRestaurant);
  
  // 延迟显示餐厅详情
  setTimeout(() => {
    showRestaurantDetails(selectedRestaurant);
  }, 1000);
}

// 高亮显示选中的餐厅
function highlightSelectedRestaurant(restaurantId) {
  const cards = document.querySelectorAll('.restaurant-card');
  cards.forEach(card => {
    if (parseInt(card.querySelector('.details-button').getAttribute('data-id')) === restaurantId) {
      card.classList.add('selected');
      setTimeout(() => {
        card.classList.remove('selected');
      }, 1000);
    }
  });
}

// 只显示选中的餐厅
function renderSelectedRestaurant(restaurant) {
  restaurantGrid.innerHTML = '';
  
  const isFavorite = favorites.includes(restaurant.id);
  const card = document.createElement('div');
  card.className = 'restaurant-card selected-restaurant';
  card.innerHTML = `
    <div class="restaurant-info">
      <div class="restaurant-header">
        <h3 class="restaurant-name">${restaurant.name}</h3>
        <div class="restaurant-rating">${restaurant.rating}</div>
      </div>
      <p class="restaurant-category">${restaurant.category} - ${restaurant.type}</p>
      <div class="restaurant-details">
        <span class="distance"><i class="fa fa-map-marker"></i> ${restaurant.distance}km</span>
        <span class="price"><i class="fa fa-money"></i> ${restaurant.price}日元</span>
        <span class="calories"><i class="fa fa-fire"></i> ${restaurant.calories}kcal</span>
      </div>
      <div class="restaurant-tags">
        ${restaurant.taste.map(taste => `<span class="tag">${taste}</span>`).join('')}
      </div>
    </div>
    <div class="restaurant-actions">
      <button class="details-button" data-id="${restaurant.id}">詳細</button>
      <button class="favorite-button ${isFavorite ? 'favorited' : ''}" data-id="${restaurant.id}">
        <i class="fa ${isFavorite ? 'fa-heart' : 'fa-heart-o'}"></i>
      </button>
      <button class="blacklist-button" data-id="${restaurant.id}">
        <i class="fa fa-ban"></i>
      </button>
    </div>
  `;
  restaurantGrid.appendChild(card);

  // 添加详情按钮点击事件
  card.querySelector('.details-button').addEventListener('click', () => showRestaurantDetails(restaurant));
  
  // 添加收藏按钮点击事件
  card.querySelector('.favorite-button').addEventListener('click', (e) => toggleFavorite(restaurant.id, e.currentTarget));
  
  // 添加黑名单按钮点击事件
  card.querySelector('.blacklist-button').addEventListener('click', () => toggleBlacklist(restaurant.id));
}

// 显示空结果提示
function renderEmptyResults() {
  restaurantGrid.innerHTML = '<p class="no-results">「ランダム選択」ボタンを押して結果をご確認ください。</p>';
}

// 获取筛选后的餐厅
function getFilteredRestaurants() {
  const categoryFilter = document.getElementById('food-category').value;
  const typeFilter = document.getElementById('food-type').value;
  const distanceFilter = document.getElementById('distance').value;
  const priceFilter = document.getElementById('price').value;
  const tasteFilters = Array.from(document.querySelectorAll('input[name="taste"]:checked')).map(checkbox => checkbox.value);
  const caloriesFilter = document.getElementById('calories').value;

  return restaurants.filter(restaurant => {
    if (blacklist.includes(restaurant.id)) return false;
    if (categoryFilter !== 'all' && restaurant.category !== categoryFilter) return false;
    if (typeFilter !== 'all' && restaurant.type !== typeFilter) return false;
    if (distanceFilter !== 'all') {
      if (distanceFilter === '1' && restaurant.distance > 1) return false;
      if (distanceFilter === '1-3' && (restaurant.distance <= 1 || restaurant.distance > 3)) return false;
      if (distanceFilter === '3-5' && (restaurant.distance <= 3 || restaurant.distance > 5)) return false;
      if (distanceFilter === '5+' && restaurant.distance <= 5) return false;
    }
    if (priceFilter !== 'all') {
    if (priceFilter === '1500' && restaurant.priceValue > 1500) return false;
    if (priceFilter === '1500-3000' && (restaurant.priceValue < 1500 || restaurant.priceValue > 3000)) return false;
    if (priceFilter === '3000-5000' && (restaurant.priceValue < 3000 || restaurant.priceValue > 5000)) return false;
    if (priceFilter === '5000+' && restaurant.priceValue < 5000) return false;
  }
    if (tasteFilters.length > 0 && !tasteFilters.some(taste => restaurant.taste.includes(taste))) return false;
    if (caloriesFilter !== 'all') {
      const LOW_CALORIE_THRESHOLD = 600;
      if (caloriesFilter === 'low' && restaurant.calories > LOW_CALORIE_THRESHOLD) return false;
      if (caloriesFilter === 'high' && restaurant.calories <= LOW_CALORIE_THRESHOLD) return false;
    }
    return true;
  });
}

// 切换收藏状态
function toggleFavorite(restaurantId, button) {
  const index = favorites.indexOf(restaurantId);
  if (index === -1) {
    favorites.push(restaurantId);
    button.classList.add('favorited');
    button.innerHTML = '<i class="fa fa-heart"></i>';
  } else {
    favorites.splice(index, 1);
    button.classList.remove('favorited');
    button.innerHTML = '<i class="fa fa-heart-o"></i>';
  }
  
  // 保存到本地存储
  localStorage.setItem('favorites', JSON.stringify(favorites));
  
  // 更新收藏列表
  updateFavoritesList();
}

// 切换黑名单状态
function toggleBlacklist(restaurantId) {
  const index = blacklist.indexOf(restaurantId);
  if (index === -1) {
    blacklist.push(restaurantId);
    alert('レストランをブラックリストに追加しました');
  } else {
    blacklist.splice(index, 1);
    alert('レストランをブラックリストから削除しました。');
  }
  
  // 保存到本地存储
  localStorage.setItem('blacklist', JSON.stringify(blacklist));
  
  // 应用筛选
  applyFilters();
  
  // 更新黑名单列表
  updateBlacklistList();
}

// 更新收藏列表
function updateFavoritesList() {
  favoritesList.innerHTML = '';
  
  if (favorites.length === 0) {
    favoritesList.innerHTML = '<p class="empty-list">お気に入りのレストランがありません。</p>';
    return;
  }
  
  favorites.forEach(restaurantId => {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
      const item = document.createElement('div');
      item.className = 'list-item';
      item.innerHTML = `
        <div class="list-info">
          <h4 class="list-name">${restaurant.name}</h4>
          <p class="list-type">${restaurant.type}</p>
        </div>
        <div class="list-actions">
          <button class="list-details-button" data-id="${restaurant.id}">
            <i class="fa fa-info-circle"></i>
          </button>
          <button class="list-remove-button" data-id="${restaurant.id}">
            <i class="fa fa-times"></i>
          </button>
        </div>
      `;
      favoritesList.appendChild(item);
      
      // 添加详情按钮点击事件
      item.querySelector('.list-details-button').addEventListener('click', () => showRestaurantDetails(restaurant));
      
      // 添加移除按钮点击事件
      item.querySelector('.list-remove-button').addEventListener('click', () => {
        toggleFavorite(restaurant.id);
      });
    }
  });
}

// 更新黑名单列表
function updateBlacklistList() {
  blacklistList.innerHTML = '';
  
  if (blacklist.length === 0) {
    blacklistList.innerHTML = '<p class="empty-list">ブラックリストに登録されているレストランはありません。</p>';
    return;
  }
  
  blacklist.forEach(restaurantId => {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
      const item = document.createElement('div');
      item.className = 'list-item';
      item.innerHTML = `
        <div class="list-info">
          <h4 class="list-name">${restaurant.name}</h4>
          <p class="list-type">${restaurant.type}</p>
        </div>
        <div class="list-actions">
          <button class="list-details-button" data-id="${restaurant.id}">
            <i class="fa fa-info-circle"></i>
          </button>
          <button class="list-remove-button" data-id="${restaurant.id}">
            <i class="fa fa-times"></i>
          </button>
        </div>
      `;
      blacklistList.appendChild(item);
      
      // 添加详情按钮点击事件
      item.querySelector('.list-details-button').addEventListener('click', () => showRestaurantDetails(restaurant));
      
      // 添加移除按钮点击事件
      item.querySelector('.list-remove-button').addEventListener('click', () => {
        toggleBlacklist(restaurant.id);
      });
    }
  });
}