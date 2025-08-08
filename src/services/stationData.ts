export interface StationData {
  id: string;
  name: string;
  kana: string;
  lines: string[];
  prefecture: string;
  latitude: number;
  longitude: number;
  company: string;
  exitPositions?: ExitPosition[];
}

export interface ExitPosition {
  name: string;
  carNumbers: number[];
  walkingTime: number; // minutes
  exitNumber?: string;
}

// 主要駅のデータベース（実際の運用では外部APIを使用）
export const stationDatabase: StationData[] = [
  // 東京駅周辺
  {
    id: 'tokyo',
    name: '東京',
    kana: 'とうきょう',
    lines: ['JR山手線', 'JR中央線', 'JR東海道線', '東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.6812,
    longitude: 139.7671,
    company: 'JR東日本'
  },
  {
    id: 'shimbashi',
    name: '新橋',
    kana: 'しんばし',
    lines: ['JR山手線', 'JR東海道線', '都営浅草線', 'ゆりかもめ'],
    prefecture: '東京都',
    latitude: 35.6659,
    longitude: 139.7587,
    company: 'JR東日本'
  },
  
  // 新宿駅周辺
  {
    id: 'shinjuku',
    name: '新宿',
    kana: 'しんじゅく',
    lines: ['JR山手線', 'JR中央線', 'JR総武線', '小田急線', '京王線', '東京メトロ丸ノ内線', '都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6896,
    longitude: 139.7006,
    company: 'JR東日本'
  },
  {
    id: 'shinjuku-sanchome',
    name: '新宿三丁目',
    kana: 'しんじゅくさんちょうめ',
    lines: ['東京メトロ丸ノ内線', '東京メトロ副都心線', '都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6938,
    longitude: 139.7034,
    company: '東京メトロ'
  },

  // 渋谷駅周辺
  {
    id: 'shibuya',
    name: '渋谷',
    kana: 'しぶや',
    lines: ['JR山手線', 'JR埼京線', '東急東横線', '東急田園都市線', '京王井の頭線', '東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.6581,
    longitude: 139.7014,
    company: 'JR東日本'
  },
  {
    id: 'omotesando',
    name: '表参道',
    kana: 'おもてさんどう',
    lines: ['東京メトロ銀座線', '東京メトロ半蔵門線', '東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6651,
    longitude: 139.7124,
    company: '東京メトロ'
  },

  // 池袋駅周辺
  {
    id: 'ikebukuro',
    name: '池袋',
    kana: 'いけぶくろ',
    lines: ['JR山手線', 'JR埼京線', '東武東上線', '西武池袋線', '東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.7295,
    longitude: 139.7111,
    company: 'JR東日本'
  },

  // 品川駅周辺
  {
    id: 'shinagawa',
    name: '品川',
    kana: 'しながわ',
    lines: ['JR山手線', 'JR東海道線', 'JR京浜東北線', '京急本線'],
    prefecture: '東京都',
    latitude: 35.6287,
    longitude: 139.7387,
    company: 'JR東日本'
  },

  // 上野駅周辺
  {
    id: 'ueno',
    name: '上野',
    kana: 'うえの',
    lines: ['JR山手線', 'JR京浜東北線', 'JR常磐線', '東京メトロ銀座線', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.7139,
    longitude: 139.7771,
    company: 'JR東日本'
  },

  // 神田駅周辺
  {
    id: 'kanda',
    name: '神田',
    kana: 'かんだ',
    lines: ['JR山手線', 'JR京浜東北線', 'JR中央線'],
    prefecture: '東京都',
    latitude: 35.6919,
    longitude: 139.7719,
    company: 'JR東日本'
  },

  // 秋葉原駅周辺
  {
    id: 'akihabara',
    name: '秋葉原',
    kana: 'あきはばら',
    lines: ['JR山手線', 'JR京浜東北線', 'JR総武線', '東京メトロ日比谷線', 'つくばエクスプレス'],
    prefecture: '東京都',
    latitude: 35.6984,
    longitude: 139.7731,
    company: 'JR東日本'
  },

  // 有楽町・銀座駅周辺
  {
    id: 'yurakucho',
    name: '有楽町',
    kana: 'ゆうらくちょう',
    lines: ['JR山手線', 'JR京浜東北線', '東京メトロ有楽町線'],
    prefecture: '東京都',
    latitude: 35.6751,
    longitude: 139.7634,
    company: 'JR東日本'
  },
  {
    id: 'ginza',
    name: '銀座',
    kana: 'ぎんざ',
    lines: ['東京メトロ銀座線', '東京メトロ丸ノ内線', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6717,
    longitude: 139.7648,
    company: '東京メトロ'
  },

  // 横浜駅周辺
  {
    id: 'yokohama',
    name: '横浜',
    kana: 'よこはま',
    lines: ['JR東海道線', 'JR京浜東北線', '東急東横線', '京急本線', '相鉄本線'],
    prefecture: '神奈川県',
    latitude: 35.4658,
    longitude: 139.6221,
    company: 'JR東日本'
  },

  // 川崎駅周辺
  {
    id: 'kawasaki',
    name: '川崎',
    kana: 'かわさき',
    lines: ['JR東海道線', 'JR京浜東北線'],
    prefecture: '神奈川県',
    latitude: 35.5308,
    longitude: 139.6970,
    company: 'JR東日本'
  },

  // 大宮駅周辺
  {
    id: 'omiya',
    name: '大宮',
    kana: 'おおみや',
    lines: ['JR東北線', 'JR高崎線', 'JR京浜東北線', '東武野田線'],
    prefecture: '埼玉県',
    latitude: 35.9061,
    longitude: 139.6239,
    company: 'JR東日本'
  },

  // 千葉駅周辺
  {
    id: 'chiba',
    name: '千葉',
    kana: 'ちば',
    lines: ['JR総武線', 'JR成田線', '千葉都市モノレール'],
    prefecture: '千葉県',
    latitude: 35.6075,
    longitude: 140.1066,
    company: 'JR東日本'
  },

  // 船橋駅周辺
  {
    id: 'funabashi',
    name: '船橋',
    kana: 'ふなばし',
    lines: ['JR総武線', 'JR総武快速線', '東武野田線'],
    prefecture: '千葉県',
    latitude: 35.6966,
    longitude: 139.9847,
    company: 'JR東日本'
  },

  // 立川駅周辺
  {
    id: 'tachikawa',
    name: '立川',
    kana: 'たちかわ',
    lines: ['JR中央線', 'JR南武線', 'JR青梅線', '多摩都市モノレール'],
    prefecture: '東京都',
    latitude: 35.6984,
    longitude: 139.4139,
    company: 'JR東日本'
  },

  // 八王子駅周辺
  {
    id: 'hachioji',
    name: '八王子',
    kana: 'はちおうじ',
    lines: ['JR中央線', 'JR横浜線', 'JR八高線', '京王線'],
    prefecture: '東京都',
    latitude: 35.6561,
    longitude: 139.3387,
    company: 'JR東日本'
  },

  // 東西線沿線
  {
    id: 'nishi-kasai',
    name: '西葛西',
    kana: 'にしかさい',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6642,
    longitude: 139.8589,
    company: '東京メトロ'
  },
  {
    id: 'kasai',
    name: '葛西',
    kana: 'かさい',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6654,
    longitude: 139.8725,
    company: '東京メトロ'
  },
  {
    id: 'urayasu',
    name: '浦安',
    kana: 'うらやす',
    lines: ['東京メトロ東西線'],
    prefecture: '千葉県',
    latitude: 35.6639,
    longitude: 139.9017,
    company: '東京メトロ'
  },
  {
    id: 'minami-gyotoku',
    name: '南行徳',
    kana: 'みなみぎょうとく',
    lines: ['東京メトロ東西線'],
    prefecture: '千葉県',
    latitude: 35.6728,
    longitude: 139.9292,
    company: '東京メトロ'
  },

  // 山手線追加駅
  {
    id: 'osaki',
    name: '大崎',
    kana: 'おおさき',
    lines: ['JR山手線', 'JR埼京線', 'りんかい線'],
    prefecture: '東京都',
    latitude: 35.6197,
    longitude: 139.7286,
    company: 'JR東日本'
  },
  {
    id: 'gotanda',
    name: '五反田',
    kana: 'ごたんだ',
    lines: ['JR山手線', '都営浅草線', '東急池上線'],
    prefecture: '東京都',
    latitude: 35.6259,
    longitude: 139.7237,
    company: 'JR東日本'
  },
  {
    id: 'meguro',
    name: '目黒',
    kana: 'めぐろ',
    lines: ['JR山手線', '東急目黒線', '東京メトロ南北線', '都営三田線'],
    prefecture: '東京都',
    latitude: 35.6339,
    longitude: 139.7158,
    company: 'JR東日本'
  },
  {
    id: 'ebisu',
    name: '恵比寿',
    kana: 'えびす',
    lines: ['JR山手線', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6466,
    longitude: 139.7102,
    company: 'JR東日本'
  },
  {
    id: 'harajuku',
    name: '原宿',
    kana: 'はらじゅく',
    lines: ['JR山手線'],
    prefecture: '東京都',
    latitude: 35.6702,
    longitude: 139.7027,
    company: 'JR東日本'
  },
  {
    id: 'yoyogi',
    name: '代々木',
    kana: 'よよぎ',
    lines: ['JR山手線', 'JR中央線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6832,
    longitude: 139.7021,
    company: 'JR東日本'
  },
  {
    id: 'nippori',
    name: '日暮里',
    kana: 'にっぽり',
    lines: ['JR山手線', 'JR京浜東北線', '京成本線', '日暮里・舎人ライナー'],
    prefecture: '東京都',
    latitude: 35.7281,
    longitude: 139.7671,
    company: 'JR東日本'
  },
  {
    id: 'komagome',
    name: '駒込',
    kana: 'こまごめ',
    lines: ['JR山手線', '東京メトロ南北線'],
    prefecture: '東京都',
    latitude: 35.7362,
    longitude: 139.7473,
    company: 'JR東日本'
  },
  {
    id: 'sugamo',
    name: '巣鴨',
    kana: 'すがも',
    lines: ['JR山手線', '都営三田線'],
    prefecture: '東京都',
    latitude: 35.7339,
    longitude: 139.7392,
    company: 'JR東日本'
  },
  {
    id: 'otsuka',
    name: '大塚',
    kana: 'おおつか',
    lines: ['JR山手線', '東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.7315,
    longitude: 139.7287,
    company: 'JR東日本'
  },
  {
    id: 'takadanobaba',
    name: '高田馬場',
    kana: 'たかだのばば',
    lines: ['JR山手線', 'JR総武線', '西武新宿線', '東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.7123,
    longitude: 139.7036,
    company: 'JR東日本'
  },
  {
    id: 'shin-okubo',
    name: '新大久保',
    kana: 'しんおおくぼ',
    lines: ['JR山手線'],
    prefecture: '東京都',
    latitude: 35.7011,
    longitude: 139.7006,
    company: 'JR東日本'
  },

  // 中央線追加駅
  {
    id: 'yotsuya',
    name: '四ツ谷',
    kana: 'よつや',
    lines: ['JR中央線', '東京メトロ丸ノ内線', '東京メトロ南北線'],
    prefecture: '東京都',
    latitude: 35.6869,
    longitude: 139.7307,
    company: 'JR東日本'
  },
  {
    id: 'ichigaya',
    name: '市ヶ谷',
    kana: 'いちがや',
    lines: ['JR中央線', '東京メトロ有楽町線', '東京メトロ南北線', '都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6938,
    longitude: 139.7395,
    company: 'JR東日本'
  },
  {
    id: 'iidabashi',
    name: '飯田橋',
    kana: 'いいだばし',
    lines: ['JR中央線', '東京メトロ東西線', '東京メトロ有楽町線', '東京メトロ南北線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.7026,
    longitude: 139.7448,
    company: 'JR東日本'
  },
  {
    id: 'suidobashi',
    name: '水道橋',
    kana: 'すいどうばし',
    lines: ['JR中央線', '都営三田線'],
    prefecture: '東京都',
    latitude: 35.7026,
    longitude: 139.7522,
    company: 'JR東日本'
  },
  {
    id: 'ochanomizu',
    name: 'お茶の水',
    kana: 'おちゃのみず',
    lines: ['JR中央線', '東京メトロ丸ノ内線', '東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6994,
    longitude: 139.7657,
    company: 'JR東日本'
  },

  // 東急線主要駅
  {
    id: 'jiyugaoka',
    name: '自由が丘',
    kana: 'じゆうがおか',
    lines: ['東急東横線', '東急大井町線'],
    prefecture: '東京都',
    latitude: 35.6081,
    longitude: 139.6683,
    company: '東急電鉄'
  },
  {
    id: 'nakameguro',
    name: '中目黒',
    kana: 'なかめぐろ',
    lines: ['東急東横線', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6444,
    longitude: 139.6998,
    company: '東急電鉄'
  },

  // 京王線主要駅
  {
    id: 'chofu',
    name: '調布',
    kana: 'ちょうふ',
    lines: ['京王線', '京王相模原線'],
    prefecture: '東京都',
    latitude: 35.6517,
    longitude: 139.5428,
    company: '京王電鉄'
  },

  // 小田急線主要駅
  {
    id: 'machida',
    name: '町田',
    kana: 'まちだ',
    lines: ['小田急線', 'JR横浜線'],
    prefecture: '東京都',
    latitude: 35.5436,
    longitude: 139.4467,
    company: '小田急電鉄'
  },

  // JR総武線・総武快速線
  {
    id: 'kinshicho',
    name: '錦糸町',
    kana: 'きんしちょう',
    lines: ['JR総武線', 'JR総武快速線', '東京メトロ半蔵門線'],
    prefecture: '東京都',
    latitude: 35.6969,
    longitude: 139.8153,
    company: 'JR東日本'
  },
  {
    id: 'ryogoku',
    name: '両国',
    kana: 'りょうごく',
    lines: ['JR総武線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6961,
    longitude: 139.7934,
    company: 'JR東日本'
  },
  {
    id: 'asakusabashi',
    name: '浅草橋',
    kana: 'あさくさばし',
    lines: ['JR総武線', '都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.7859,
    company: 'JR東日本'
  },

  // JR埼京線・湘南新宿ライン
  {
    id: 'osaki',
    name: '大崎',
    kana: 'おおさき',
    lines: ['JR山手線', 'JR埼京線', 'JR湘南新宿ライン', 'りんかい線'],
    prefecture: '東京都',
    latitude: 35.6197,
    longitude: 139.7286,
    company: 'JR東日本'
  },
  {
    id: 'ebisu',
    name: '恵比寿',
    kana: 'えびす',
    lines: ['JR山手線', 'JR埼京線', 'JR湘南新宿ライン', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6466,
    longitude: 139.7102,
    company: 'JR東日本'
  },
  {
    id: 'akabane',
    name: '赤羽',
    kana: 'あかばね',
    lines: ['JR京浜東北線', 'JR埼京線', 'JR湘南新宿ライン', 'JR高崎線', 'JR宇都宮線'],
    prefecture: '東京都',
    latitude: 35.7773,
    longitude: 139.7222,
    company: 'JR東日本'
  },

  // 東京メトロ銀座線
  {
    id: 'asakusa',
    name: '浅草',
    kana: 'あさくさ',
    lines: ['東京メトロ銀座線', '都営浅草線', '東武伊勢崎線', 'つくばエクスプレス'],
    prefecture: '東京都',
    latitude: 35.7117,
    longitude: 139.7967,
    company: '東京メトロ'
  },
  {
    id: 'tawaramachi',
    name: '田原町',
    kana: 'たわらまち',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.7078,
    longitude: 139.7858,
    company: '東京メトロ'
  },
  {
    id: 'inaricho',
    name: '稲荷町',
    kana: 'いなりちょう',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.7069,
    longitude: 139.7806,
    company: '東京メトロ'
  },
  {
    id: 'suehirocho',
    name: '末広町',
    kana: 'すえひろちょう',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.7031,
    longitude: 139.7739,
    company: '東京メトロ'
  },
  {
    id: 'kanda-ginza',
    name: '神田',
    kana: 'かんだ',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.6946,
    longitude: 139.7731,
    company: '東京メトロ'
  },
  {
    id: 'mitsukoshimae',
    name: '三越前',
    kana: 'みつこしまえ',
    lines: ['東京メトロ銀座線', '東京メトロ半蔵門線'],
    prefecture: '東京都',
    latitude: 35.6878,
    longitude: 139.7742,
    company: '東京メトロ'
  },
  {
    id: 'nihombashi',
    name: '日本橋',
    kana: 'にほんばし',
    lines: ['東京メトロ銀座線', '東京メトロ東西線', '都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6831,
    longitude: 139.7733,
    company: '東京メトロ'
  },
  {
    id: 'kyoboshi',
    name: '京橋',
    kana: 'きょうばし',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.6758,
    longitude: 139.7709,
    company: '東京メトロ'
  },
  {
    id: 'shimbashi-ginza',
    name: '新橋',
    kana: 'しんばし',
    lines: ['東京メトロ銀座線'],
    prefecture: '東京都',
    latitude: 35.6680,
    longitude: 139.7584,
    company: '東京メトロ'
  },
  {
    id: 'toranomon',
    name: '虎ノ門',
    kana: 'とらのもん',
    lines: ['東京メトロ銀座線', '東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6686,
    longitude: 139.7521,
    company: '東京メトロ'
  },
  {
    id: 'tameike-sanno',
    name: '溜池山王',
    kana: 'ためいけさんのう',
    lines: ['東京メトロ銀座線', '東京メトロ南北線'],
    prefecture: '東京都',
    latitude: 35.6742,
    longitude: 139.7398,
    company: '東京メトロ'
  },
  {
    id: 'akasaka-mitsuke',
    name: '赤坂見附',
    kana: 'あかさかみつけ',
    lines: ['東京メトロ銀座線', '東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.6787,
    longitude: 139.7370,
    company: '東京メトロ'
  },

  // 東京メトロ丸ノ内線
  {
    id: 'kokkai-gijidomae',
    name: '国会議事堂前',
    kana: 'こっかいぎじどうまえ',
    lines: ['東京メトロ丸ノ内線', '東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6743,
    longitude: 139.7430,
    company: '東京メトロ'
  },
  {
    id: 'kasumigaseki',
    name: '霞ケ関',
    kana: 'かすみがせき',
    lines: ['東京メトロ丸ノ内線', '東京メトロ日比谷線', '東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6735,
    longitude: 139.7544,
    company: '東京メトロ'
  },
  {
    id: 'ginza-itchome',
    name: '銀座一丁目',
    kana: 'ぎんざいっちょうめ',
    lines: ['東京メトロ有楽町線'],
    prefecture: '東京都',
    latitude: 35.6727,
    longitude: 139.7683,
    company: '東京メトロ'
  },
  {
    id: 'awajicho',
    name: '淡路町',
    kana: 'あわじちょう',
    lines: ['東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.6955,
    longitude: 139.7690,
    company: '東京メトロ'
  },
  {
    id: 'ochanomizu-maru',
    name: 'お茶の水',
    kana: 'おちゃのみず',
    lines: ['東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.6994,
    longitude: 139.7657,
    company: '東京メトロ'
  },
  {
    id: 'hongosanchome',
    name: '本郷三丁目',
    kana: 'ほんごうさんちょうめ',
    lines: ['東京メトロ丸ノ内線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.7077,
    longitude: 139.7619,
    company: '東京メトロ'
  },
  {
    id: 'korakuen',
    name: '後楽園',
    kana: 'こうらくえん',
    lines: ['東京メトロ丸ノ内線', '東京メトロ南北線'],
    prefecture: '東京都',
    latitude: 35.7058,
    longitude: 139.7518,
    company: '東京メトロ'
  },
  {
    id: 'myogadani',
    name: '茗荷谷',
    kana: 'みょうがだに',
    lines: ['東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.7214,
    longitude: 139.7383,
    company: '東京メトロ'
  },
  {
    id: 'shin-otsuka',
    name: '新大塚',
    kana: 'しんおおつか',
    lines: ['東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.7281,
    longitude: 139.7283,
    company: '東京メトロ'
  },

  // 東京メトロ日比谷線
  {
    id: 'kita-senju',
    name: '北千住',
    kana: 'きたせんじゅ',
    lines: ['東京メトロ日比谷線', '東京メトロ千代田線', 'JR常磐線', '東武伊勢崎線', 'つくばエクスプレス'],
    prefecture: '東京都',
    latitude: 35.7495,
    longitude: 139.8044,
    company: '東京メトロ'
  },
  {
    id: 'minami-senju',
    name: '南千住',
    kana: 'みなみせんじゅ',
    lines: ['東京メトロ日比谷線', 'JR常磐線', 'つくばエクスプレス'],
    prefecture: '東京都',
    latitude: 35.7339,
    longitude: 139.7983,
    company: '東京メトロ'
  },
  {
    id: 'iriya',
    name: '入谷',
    kana: 'いりや',
    lines: ['東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.7267,
    longitude: 139.7875,
    company: '東京メトロ'
  },
  {
    id: 'ueno-hibiya',
    name: '上野',
    kana: 'うえの',
    lines: ['東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.7078,
    longitude: 139.7764,
    company: '東京メトロ'
  },
  {
    id: 'ningyocho',
    name: '人形町',
    kana: 'にんぎょうちょう',
    lines: ['東京メトロ日比谷線', '都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6864,
    longitude: 139.7831,
    company: '東京メトロ'
  },
  {
    id: 'kayabacho',
    name: '茅場町',
    kana: 'かやばちょう',
    lines: ['東京メトロ日比谷線', '東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6806,
    longitude: 139.7758,
    company: '東京メトロ'
  },
  {
    id: 'hatchobori',
    name: '八丁堀',
    kana: 'はっちょうぼり',
    lines: ['東京メトロ日比谷線', 'JR京葉線'],
    prefecture: '東京都',
    latitude: 35.6723,
    longitude: 139.7778,
    company: '東京メトロ'
  },
  {
    id: 'tsukiji',
    name: '築地',
    kana: 'つきじ',
    lines: ['東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6711,
    longitude: 139.7706,
    company: '東京メトロ'
  },
  {
    id: 'higashi-ginza',
    name: '東銀座',
    kana: 'ひがしぎんざ',
    lines: ['東京メトロ日比谷線', '都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6697,
    longitude: 139.7673,
    company: '東京メトロ'
  },
  {
    id: 'kamiyacho',
    name: '神谷町',
    kana: 'かみやちょう',
    lines: ['東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6658,
    longitude: 139.7456,
    company: '東京メトロ'
  },
  {
    id: 'roppongi',
    name: '六本木',
    kana: 'ろっぽんぎ',
    lines: ['東京メトロ日比谷線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6628,
    longitude: 139.7311,
    company: '東京メトロ'
  },
  {
    id: 'hiroo',
    name: '広尾',
    kana: 'ひろお',
    lines: ['東京メトロ日比谷線'],
    prefecture: '東京都',
    latitude: 35.6503,
    longitude: 139.7256,
    company: '東京メトロ'
  },

  // 東京メトロ東西線（追加分）
  {
    id: 'nakano',
    name: '中野',
    kana: 'なかの',
    lines: ['JR中央線', '東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.7056,
    longitude: 139.6658,
    company: 'JR東日本'
  },
  {
    id: 'ochiai',
    name: '落合',
    kana: 'おちあい',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.7169,
    longitude: 139.6825,
    company: '東京メトロ'
  },
  {
    id: 'waseda',
    name: '早稲田',
    kana: 'わせだ',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.7108,
    longitude: 139.7197,
    company: '東京メトロ'
  },
  {
    id: 'kagurazaka',
    name: '神楽坂',
    kana: 'かぐらざか',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.7022,
    longitude: 139.7394,
    company: '東京メトロ'
  },
  {
    id: 'kudanshita',
    name: '九段下',
    kana: 'くだんした',
    lines: ['東京メトロ東西線', '東京メトロ半蔵門線', '都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.7481,
    company: '東京メトロ'
  },
  {
    id: 'takebashi',
    name: '竹橋',
    kana: 'たけばし',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6897,
    longitude: 139.7511,
    company: '東京メトロ'
  },
  {
    id: 'otemachi',
    name: '大手町',
    kana: 'おおてまち',
    lines: ['東京メトロ東西線', '東京メトロ丸ノ内線', '東京メトロ千代田線', '東京メトロ半蔵門線', '都営三田線'],
    prefecture: '東京都',
    latitude: 35.6847,
    longitude: 139.7656,
    company: '東京メトロ'
  },
  {
    id: 'monzen-nakacho',
    name: '門前仲町',
    kana: 'もんぜんなかちょう',
    lines: ['東京メトロ東西線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6719,
    longitude: 139.7936,
    company: '東京メトロ'
  },
  {
    id: 'kiba',
    name: '木場',
    kana: 'きば',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6697,
    longitude: 139.8047,
    company: '東京メトロ'
  },
  {
    id: 'toyocho',
    name: '東陽町',
    kana: 'とうようちょう',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6658,
    longitude: 139.8167,
    company: '東京メトロ'
  },
  {
    id: 'minami-sunamachi',
    name: '南砂町',
    kana: 'みなみすなまち',
    lines: ['東京メトロ東西線'],
    prefecture: '東京都',
    latitude: 35.6653,
    longitude: 139.8361,
    company: '東京メトロ'
  },

  // 東京メトロ千代田線
  {
    id: 'ayase',
    name: '綾瀬',
    kana: 'あやせ',
    lines: ['東京メトロ千代田線', 'JR常磐線'],
    prefecture: '東京都',
    latitude: 35.7711,
    longitude: 139.8358,
    company: '東京メトロ'
  },
  {
    id: 'machiya',
    name: '町屋',
    kana: 'まちや',
    lines: ['東京メトロ千代田線', '京成本線', '都電荒川線'],
    prefecture: '東京都',
    latitude: 35.7411,
    longitude: 139.7833,
    company: '東京メトロ'
  },
  {
    id: 'nezu',
    name: '根津',
    kana: 'ねづ',
    lines: ['東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.7267,
    longitude: 139.7708,
    company: '東京メトロ'
  },
  {
    id: 'yushima',
    name: '湯島',
    kana: 'ゆしま',
    lines: ['東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.7072,
    longitude: 139.7683,
    company: '東京メトロ'
  },
  {
    id: 'shin-ochanomizu',
    name: '新御茶ノ水',
    kana: 'しんおちゃのみず',
    lines: ['東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6997,
    longitude: 139.7650,
    company: '東京メトロ'
  },
  {
    id: 'omotesando-chiyoda',
    name: '表参道',
    kana: 'おもてさんどう',
    lines: ['東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6651,
    longitude: 139.7124,
    company: '東京メトロ'
  },
  {
    id: 'meiji-jingumae',
    name: '明治神宮前',
    kana: 'めいじじんぐうまえ',
    lines: ['東京メトロ千代田線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.6697,
    longitude: 139.7028,
    company: '東京メトロ'
  },

  // 東京メトロ有楽町線
  {
    id: 'wakoshi',
    name: '和光市',
    kana: 'わこうし',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線', '東武東上線'],
    prefecture: '埼玉県',
    latitude: 35.7817,
    longitude: 139.6056,
    company: '東京メトロ'
  },
  {
    id: 'narimasu',
    name: '成増',
    kana: 'なります',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線', '東武東上線'],
    prefecture: '東京都',
    latitude: 35.7758,
    longitude: 139.6297,
    company: '東京メトロ'
  },
  {
    id: 'chikatetsu-narimasu',
    name: '地下鉄成増',
    kana: 'ちかてつなります',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7758,
    longitude: 139.6333,
    company: '東京メトロ'
  },
  {
    id: 'chikatetsu-akatsuka',
    name: '地下鉄赤塚',
    kana: 'ちかてつあかつか',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7631,
    longitude: 139.6503,
    company: '東京メトロ'
  },
  {
    id: 'heiwadai',
    name: '平和台',
    kana: 'へいわだい',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7536,
    longitude: 139.6592,
    company: '東京メトロ'
  },
  {
    id: 'hikawadai',
    name: '氷川台',
    kana: 'ひかわだい',
    lines: ['東京メトロ有楽町線'],
    prefecture: '東京都',
    latitude: 35.7431,
    longitude: 139.6719,
    company: '東京メトロ'
  },
  {
    id: 'kotake-mukaihara',
    name: '小竹向原',
    kana: 'こたけむかいはら',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線', '西武有楽町線'],
    prefecture: '東京都',
    latitude: 35.7403,
    longitude: 139.6947,
    company: '東京メトロ'
  },
  {
    id: 'kanamecho',
    name: '要町',
    kana: 'かなめちょう',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7328,
    longitude: 139.7056,
    company: '東京メトロ'
  },
  {
    id: 'senkawa',
    name: '千川',
    kana: 'せんかわ',
    lines: ['東京メトロ有楽町線', '東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7278,
    longitude: 139.7139,
    company: '東京メトロ'
  },
  {
    id: 'zoshigaya',
    name: '雑司が谷',
    kana: 'ぞうしがや',
    lines: ['東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7206,
    longitude: 139.7197,
    company: '東京メトロ'
  },
  {
    id: 'nishi-waseda',
    name: '西早稲田',
    kana: 'にしわせだ',
    lines: ['東京メトロ副都心線'],
    prefecture: '東京都',
    latitude: 35.7125,
    longitude: 139.7139,
    company: '東京メトロ'
  },
  {
    id: 'higashi-ikebukuro',
    name: '東池袋',
    kana: 'ひがしいけぶくろ',
    lines: ['東京メトロ有楽町線'],
    prefecture: '東京都',
    latitude: 35.7278,
    longitude: 139.7197,
    company: '東京メトロ'
  },

  // 都営浅草線
  {
    id: 'nippori-toneri',
    name: '日暮里',
    kana: 'にっぽり',
    lines: ['都営日暮里・舎人ライナー'],
    prefecture: '東京都',
    latitude: 35.7281,
    longitude: 139.7671,
    company: '都営'
  },
  {
    id: 'oshiage',
    name: '押上',
    kana: 'おしあげ',
    lines: ['都営浅草線', '東京メトロ半蔵門線', '京成押上線', '東武伊勢崎線'],
    prefecture: '東京都',
    latitude: 35.7100,
    longitude: 139.8139,
    company: '都営'
  },
  {
    id: 'honjo-azumabashi',
    name: '本所吾妻橋',
    kana: 'ほんじょあづまばし',
    lines: ['都営浅草線'],
    prefecture: '東京都',
    latitude: 35.7056,
    longitude: 139.8044,
    company: '都営'
  },
  {
    id: 'kuramae',
    name: '蔵前',
    kana: 'くらまえ',
    lines: ['都営浅草線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.7031,
    longitude: 139.7881,
    company: '都営'
  },
  {
    id: 'takaracho',
    name: '宝町',
    kana: 'たからちょう',
    lines: ['都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6758,
    longitude: 139.7742,
    company: '都営'
  },
  {
    id: 'daimon',
    name: '大門',
    kana: 'だいもん',
    lines: ['都営浅草線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6569,
    longitude: 139.7506,
    company: '都営'
  },

  // 都営三田線
  {
    id: 'meguro-mita',
    name: '目黒',
    kana: 'めぐろ',
    lines: ['都営三田線'],
    prefecture: '東京都',
    latitude: 35.6339,
    longitude: 139.7158,
    company: '都営'
  },
  {
    id: 'shirokane-takanawa',
    name: '白金高輪',
    kana: 'しろかねたかなわ',
    lines: ['都営三田線', '東京メトロ南北線'],
    prefecture: '東京都',
    latitude: 35.6386,
    longitude: 139.7378,
    company: '都営'
  },
  {
    id: 'mita',
    name: '三田',
    kana: 'みた',
    lines: ['都営三田線', '都営浅草線'],
    prefecture: '東京都',
    latitude: 35.6481,
    longitude: 139.7475,
    company: '都営'
  },
  {
    id: 'onarimon',
    name: '御成門',
    kana: 'おなりもん',
    lines: ['都営三田線'],
    prefecture: '東京都',
    latitude: 35.6583,
    longitude: 139.7522,
    company: '都営'
  },
  {
    id: 'uchisaiwaicho',
    name: '内幸町',
    kana: 'うちさいわいちょう',
    lines: ['都営三田線'],
    prefecture: '東京都',
    latitude: 35.6733,
    longitude: 139.7575,
    company: '都営'
  },
  {
    id: 'hibiya',
    name: '日比谷',
    kana: 'ひびや',
    lines: ['都営三田線', '東京メトロ日比谷線', '東京メトロ千代田線'],
    prefecture: '東京都',
    latitude: 35.6742,
    longitude: 139.7597,
    company: '都営'
  },
  {
    id: 'jimbocho',
    name: '神保町',
    kana: 'じんぼうちょう',
    lines: ['都営三田線', '都営新宿線', '東京メトロ半蔵門線'],
    prefecture: '東京都',
    latitude: 35.6956,
    longitude: 139.7569,
    company: '都営'
  },

  // 都営新宿線
  {
    id: 'motoyawata',
    name: '本八幡',
    kana: 'もとやわた',
    lines: ['都営新宿線', 'JR総武線', '京成本線'],
    prefecture: '千葉県',
    latitude: 35.7222,
    longitude: 139.9289,
    company: '都営'
  },
  {
    id: 'funabori',
    name: '船堀',
    kana: 'ふなぼり',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6786,
    longitude: 139.8675,
    company: '都営'
  },
  {
    id: 'higashi-ojima',
    name: '東大島',
    kana: 'ひがしおおじま',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.8583,
    company: '都営'
  },
  {
    id: 'ojima',
    name: '大島',
    kana: 'おおじま',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.8447,
    company: '都営'
  },
  {
    id: 'nishi-ojima',
    name: '西大島',
    kana: 'にしおおじま',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.8331,
    company: '都営'
  },
  {
    id: 'sumiyoshi',
    name: '住吉',
    kana: 'すみよし',
    lines: ['都営新宿線', '東京メトロ半蔵門線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.8169,
    company: '都営'
  },
  {
    id: 'morishita',
    name: '森下',
    kana: 'もりした',
    lines: ['都営新宿線', '都営大江戸線'],
    prefecture: '東京都',
    latitude: 35.6958,
    longitude: 139.7981,
    company: '都営'
  },
  {
    id: 'hamachō',
    name: '浜町',
    kana: 'はまちょう',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6889,
    longitude: 139.7856,
    company: '都営'
  },
  {
    id: 'iwamotocho',
    name: '岩本町',
    kana: 'いわもとちょう',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6931,
    longitude: 139.7781,
    company: '都営'
  },
  {
    id: 'bakurocho',
    name: '馬喰横山',
    kana: 'ばくろよこやま',
    lines: ['都営新宿線'],
    prefecture: '東京都',
    latitude: 35.6953,
    longitude: 139.7817,
    company: '都営'
  },

  // 神奈川県主要駅
  {
    id: 'musashi-kosugi',
    name: '武蔵小杉',
    kana: 'むさしこすぎ',
    lines: ['JR東海道線', 'JR横須賀線', 'JR南武線', '東急東横線', '東急目黒線'],
    prefecture: '神奈川県',
    latitude: 35.5783,
    longitude: 139.6567,
    company: 'JR東日本'
  },
  {
    id: 'shin-yokohama',
    name: '新横浜',
    kana: 'しんよこはま',
    lines: ['JR東海道新幹線', 'JR横浜線', '横浜市営地下鉄ブルーライン'],
    prefecture: '神奈川県',
    latitude: 35.5075,
    longitude: 139.6172,
    company: 'JR東海'
  },
  {
    id: 'kanazawa-bunko',
    name: '金沢文庫',
    kana: 'かなざわぶんこ',
    lines: ['京急本線'],
    prefecture: '神奈川県',
    latitude: 35.3400,
    longitude: 139.6175,
    company: '京急電鉄'
  },
  {
    id: 'kanazawa-hakkei',
    name: '金沢八景',
    kana: 'かなざわはっけい',
    lines: ['京急本線', '京急逗子線'],
    prefecture: '神奈川県',
    latitude: 35.3331,
    longitude: 139.6225,
    company: '京急電鉄'
  },
  {
    id: 'kamakura',
    name: '鎌倉',
    kana: 'かまくら',
    lines: ['JR東海道線', 'JR横須賀線', '江ノ島電鉄'],
    prefecture: '神奈川県',
    latitude: 35.3197,
    longitude: 139.5492,
    company: 'JR東日本'
  },
  {
    id: 'fujisawa',
    name: '藤沢',
    kana: 'ふじさわ',
    lines: ['JR東海道線', '小田急江ノ島線', '江ノ島電鉄'],
    prefecture: '神奈川県',
    latitude: 35.3397,
    longitude: 139.4889,
    company: 'JR東日本'
  },

  // 千葉県主要駅
  {
    id: 'nishi-funabashi',
    name: '西船橋',
    kana: 'にしふなばし',
    lines: ['JR総武線', 'JR京葉線', '東京メトロ東西線', '東葉高速鉄道'],
    prefecture: '千葉県',
    latitude: 35.7044,
    longitude: 139.9589,
    company: 'JR東日本'
  },
  {
    id: 'ichikawa',
    name: '市川',
    kana: 'いちかわ',
    lines: ['JR総武線', 'JR総武快速線'],
    prefecture: '千葉県',
    latitude: 35.7222,
    longitude: 139.9308,
    company: 'JR東日本'
  },
  {
    id: 'koiwa',
    name: '小岩',
    kana: 'こいわ',
    lines: ['JR総武線', 'JR総武快速線'],
    prefecture: '東京都',
    latitude: 35.7308,
    longitude: 139.8833,
    company: 'JR東日本'
  },
  {
    id: 'nippori-chiba',
    name: '日暮里',
    kana: 'にっぽり',
    lines: ['JR常磐線'],
    prefecture: '東京都',
    latitude: 35.7281,
    longitude: 139.7671,
    company: 'JR東日本'
  },
  {
    id: 'kashiwa',
    name: '柏',
    kana: 'かしわ',
    lines: ['JR常磐線', 'JR常磐線快速', '東武野田線'],
    prefecture: '千葉県',
    latitude: 35.8617,
    longitude: 139.9706,
    company: 'JR東日本'
  },
  {
    id: 'matsudo',
    name: '松戸',
    kana: 'まつど',
    lines: ['JR常磐線', 'JR常磐線快速', '新京成線'],
    prefecture: '千葉県',
    latitude: 35.7833,
    longitude: 139.9031,
    company: 'JR東日本'
  },
  {
    id: 'kameari',
    name: '亀有',
    kana: 'かめあり',
    lines: ['JR常磐線'],
    prefecture: '東京都',
    latitude: 35.7619,
    longitude: 139.8489,
    company: 'JR東日本'
  },
  {
    id: 'narita',
    name: '成田',
    kana: 'なりた',
    lines: ['JR成田線', '京成本線'],
    prefecture: '千葉県',
    latitude: 35.7767,
    longitude: 140.3156,
    company: 'JR東日本'
  },
  {
    id: 'narita-airport',
    name: '成田空港',
    kana: 'なりたくうこう',
    lines: ['JR成田線', '京成本線', '成田スカイアクセス'],
    prefecture: '千葉県',
    latitude: 35.7647,
    longitude: 140.3861,
    company: 'JR東日本'
  },

  // 埼玉県主要駅
  {
    id: 'urawa',
    name: '浦和',
    kana: 'うらわ',
    lines: ['JR東北線', 'JR高崎線', 'JR京浜東北線'],
    prefecture: '埼玉県',
    latitude: 35.8619,
    longitude: 139.6586,
    company: 'JR東日本'
  },
  {
    id: 'kawaguchi',
    name: '川口',
    kana: 'かわぐち',
    lines: ['JR京浜東北線'],
    prefecture: '埼玉県',
    latitude: 35.8075,
    longitude: 139.7247,
    company: 'JR東日本'
  },
  {
    id: 'nishikawaguchi',
    name: '西川口',
    kana: 'にしかわぐち',
    lines: ['JR京浜東北線'],
    prefecture: '埼玉県',
    latitude: 35.8031,
    longitude: 139.7086,
    company: 'JR東日本'
  },
  {
    id: 'warabi',
    name: '蕨',
    kana: 'わらび',
    lines: ['JR京浜東北線'],
    prefecture: '埼玉県',
    latitude: 35.8269,
    longitude: 139.6789,
    company: 'JR東日本'
  },
  {
    id: 'minami-urawa',
    name: '南浦和',
    kana: 'みなみうらわ',
    lines: ['JR京浜東北線', 'JR武蔵野線'],
    prefecture: '埼玉県',
    latitude: 35.8458,
    longitude: 139.6653,
    company: 'JR東日本'
  },
  {
    id: 'tokorozawa',
    name: '所沢',
    kana: 'ところざわ',
    lines: ['西武池袋線', '西武新宿線'],
    prefecture: '埼玉県',
    latitude: 35.7992,
    longitude: 139.4689,
    company: '西武鉄道'
  },
  {
    id: 'kawagoe',
    name: '川越',
    kana: 'かわごえ',
    lines: ['JR川越線', '東武東上線', '西武新宿線'],
    prefecture: '埼玉県',
    latitude: 35.9248,
    longitude: 139.4853,
    company: 'JR東日本'
  },

  // 東急線主要駅（追加）
  {
    id: 'denenchofu',
    name: '田園調布',
    kana: 'でんえんちょうふ',
    lines: ['東急東横線', '東急目黒線'],
    prefecture: '東京都',
    latitude: 35.6025,
    longitude: 139.6736,
    company: '東急電鉄'
  },
  {
    id: 'musashi-koganei',
    name: '武蔵小金井',
    kana: 'むさしこがねい',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.6997,
    longitude: 139.5053,
    company: 'JR東日本'
  },
  {
    id: 'kunitachi',
    name: '国立',
    kana: 'くにたち',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.6842,
    longitude: 139.4442,
    company: 'JR東日本'
  },
  {
    id: 'kokubunji',
    name: '国分寺',
    kana: 'こくぶんじ',
    lines: ['JR中央線', 'JR武蔵野線', '西武国分寺線'],
    prefecture: '東京都',
    latitude: 35.7025,
    longitude: 139.4606,
    company: 'JR東日本'
  },

  // 京王線主要駅（追加）
  {
    id: 'shimo-kitazawa',
    name: '下北沢',
    kana: 'しもきたざわ',
    lines: ['小田急線', '京王井の頭線'],
    prefecture: '東京都',
    latitude: 35.6614,
    longitude: 139.6669,
    company: '小田急電鉄'
  },
  {
    id: 'chitose-karasuyama',
    name: '千歳烏山',
    kana: 'ちとせからすやま',
    lines: ['京王線'],
    prefecture: '東京都',
    latitude: 35.6714,
    longitude: 139.5939,
    company: '京王電鉄'
  },
  {
    id: 'tama-center',
    name: '多摩センター',
    kana: 'たませんたー',
    lines: ['京王相模原線', '小田急多摩線', '多摩都市モノレール'],
    prefecture: '東京都',
    latitude: 35.6247,
    longitude: 139.4464,
    company: '京王電鉄'
  },

  // 中央線沿線追加
  {
    id: 'koenji',
    name: '高円寺',
    kana: 'こうえんじ',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.7056,
    longitude: 139.6494,
    company: 'JR東日本'
  },
  {
    id: 'asagaya',
    name: '阿佐ヶ谷',
    kana: 'あさがや',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.7047,
    longitude: 139.6347,
    company: 'JR東日本'
  },
  {
    id: 'ogikubo',
    name: '荻窪',
    kana: 'おぎくぼ',
    lines: ['JR中央線', '東京メトロ丸ノ内線'],
    prefecture: '東京都',
    latitude: 35.7011,
    longitude: 139.6197,
    company: 'JR東日本'
  },
  {
    id: 'nishi-ogikubo',
    name: '西荻窪',
    kana: 'にしおぎくぼ',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.7011,
    longitude: 139.6011,
    company: 'JR東日本'
  },
  {
    id: 'mitaka',
    name: '三鷹',
    kana: 'みたか',
    lines: ['JR中央線'],
    prefecture: '東京都',
    latitude: 35.6833,
    longitude: 139.5597,
    company: 'JR東日本'
  }
];

// 駅検索関数
export const searchStations = (query: string, limit: number = 10): StationData[] => {
  if (!query || query.length < 1) return [];
  
  const queryLower = query.toLowerCase();
  const queryKana = convertToHiragana(query);
  
  return stationDatabase
    .filter(station => {
      // 駅名での検索
      if (station.name.includes(query)) return true;
      
      // ひらがな読みでの検索
      if (station.kana.includes(queryKana)) return true;
      
      // 路線名での検索
      if (station.lines.some(line => line.includes(query))) return true;
      
      return false;
    })
    .sort((a, b) => {
      // 完全一致を優先
      if (a.name === query) return -1;
      if (b.name === query) return 1;
      
      // 前方一致を優先
      if (a.name.startsWith(query) && !b.name.startsWith(query)) return -1;
      if (b.name.startsWith(query) && !a.name.startsWith(query)) return 1;
      
      // 文字数の短い順
      return a.name.length - b.name.length;
    })
    .slice(0, limit);
};

// ひらがな変換関数（簡易版）
const convertToHiragana = (str: string): string => {
  return str.replace(/[ァ-ヶ]/g, (match) => {
    const chr = match.charCodeAt(0) - 0x60;
    return String.fromCharCode(chr);
  });
};

// 駅IDから駅データを取得
export const getStationById = (id: string): StationData | undefined => {
  return stationDatabase.find(station => station.id === id);
};

// 駅名から駅データを取得
export const getStationByName = (name: string): StationData | undefined => {
  return stationDatabase.find(station => station.name === name);
};