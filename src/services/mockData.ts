import { Sauna, Restaurant } from '../types';

export const mockSaunas: Sauna[] = [
  {
    id: '1',
    name: '湯河原温泉 万葉の湯',
    address: '神奈川県足柄下郡湯河原町土肥4-4',
    latitude: 35.1565,
    longitude: 139.1065,
    description: '湯河原の自然に囲まれた本格的な温泉施設。高品質なサウナと冷たい水風呂で最高のととのい体験を。',
    facilities: {
      sauna_rooms: [
        {
          name: 'フィンランドサウナ',
          temperature: 90,
          humidity: 15,
          capacity: 20,
          type: 'ドライサウナ',
          images: ['/sauna1.jpg']
        }
      ],
      cold_baths: [
        {
          name: '水風呂',
          temperature: 16,
          depth: 1.2,
          type: '地下水',
          images: ['/cold-bath1.jpg']
        }
      ],
      rest_areas: [
        {
          name: '外気浴エリア',
          indoor: false,
          outdoor: true,
          images: ['/rest1.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '外気浴', '食事処', '駐車場', 'Wi-Fi'],
    opening_hours: {
      monday: { open: '06:00', close: '24:00' },
      tuesday: { open: '06:00', close: '24:00' },
      wednesday: { open: '06:00', close: '24:00' },
      thursday: { open: '06:00', close: '24:00' },
      friday: { open: '06:00', close: '24:00' },
      saturday: { open: '06:00', close: '24:00' },
      sunday: { open: '06:00', close: '24:00' }
    },
    pricing: {
      adult: 2500,
      child: 1200,
      senior: 2000,
      special_offers: ['平日割引', '学生割引']
    },
    contact: {
      phone: '0465-62-2626',
      website: 'https://yugawara.manyo.co.jp/',
      email: 'info@yugawara.manyo.co.jp'
    },
    ratings: {
      overall: 4.7,
      cleanliness: 4.8,
      facilities: 4.6,
      value: 4.5,
      review_count: 1850
    },
    images: {
      exterior: ['/exterior1.jpg'],
      interior: ['/interior1.jpg'],
      sauna_room: ['/sauna1.jpg'],
      cold_bath: ['/cold-bath1.jpg'],
      rest_area: ['/rest1.jpg']
    },
    reviews: []
  },
  {
    id: '2',
    name: 'サウナ&ホテル かるまる',
    address: '東京都豊島区池袋2-7-7',
    latitude: 35.7295,
    longitude: 139.7101,
    description: '池袋駅から徒歩3分。24時間営業のサウナ専門施設。多彩なサウナと極上の水風呂でサウナー憧れの聖地。',
    facilities: {
      sauna_rooms: [
        {
          name: 'アウフグース',
          temperature: 95,
          humidity: 12,
          capacity: 30,
          type: 'ドライサウナ',
          images: ['/sauna2.jpg']
        },
        {
          name: 'ケロサウナ',
          temperature: 80,
          humidity: 40,
          capacity: 15,
          type: 'スチームサウナ',
          images: ['/sauna3.jpg']
        }
      ],
      cold_baths: [
        {
          name: '超極冷水風呂',
          temperature: 12,
          depth: 1.1,
          type: 'チラー冷却',
          images: ['/cold-bath2.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'リクライニングエリア',
          indoor: true,
          outdoor: false,
          images: ['/rest2.jpg']
        }
      ]
    },
    amenities: ['アウフグース', '24時間営業', '宿泊可能', 'レストラン', 'マッサージ'],
    opening_hours: {
      monday: { open: '00:00', close: '24:00' },
      tuesday: { open: '00:00', close: '24:00' },
      wednesday: { open: '00:00', close: '24:00' },
      thursday: { open: '00:00', close: '24:00' },
      friday: { open: '00:00', close: '24:00' },
      saturday: { open: '00:00', close: '24:00' },
      sunday: { open: '00:00', close: '24:00' }
    },
    pricing: {
      adult: 1980,
      child: 0,
      senior: 1680,
      special_offers: ['深夜料金', '会員割引']
    },
    contact: {
      phone: '03-5985-2700',
      website: 'https://saunakarumal.com/',
      email: 'info@saunakarumal.com'
    },
    ratings: {
      overall: 4.9,
      cleanliness: 4.9,
      facilities: 4.8,
      value: 4.7,
      review_count: 3200
    },
    images: {
      exterior: ['/exterior2.jpg'],
      interior: ['/interior2.jpg'],
      sauna_room: ['/sauna2.jpg', '/sauna3.jpg'],
      cold_bath: ['/cold-bath2.jpg'],
      rest_area: ['/rest2.jpg']
    },
    reviews: []
  },
  {
    id: '3',
    name: 'スカイスパYOKOHAMA',
    address: '神奈川県横浜市西区高島2-19-12',
    latitude: 35.4658,
    longitude: 139.6201,
    description: '横浜駅直結の都市型スパ。地上14階からの絶景を楽しみながらサウナでととのう贅沢体験。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ドライサウナ',
          temperature: 88,
          humidity: 10,
          capacity: 25,
          type: 'ドライサウナ',
          images: ['/sauna4.jpg']
        },
        {
          name: 'スチームサウナ',
          temperature: 45,
          humidity: 100,
          capacity: 12,
          type: 'スチームサウナ',
          images: ['/sauna5.jpg']
        }
      ],
      cold_baths: [
        {
          name: '冷水風呂',
          temperature: 17,
          depth: 1.0,
          type: 'チラー冷却',
          images: ['/cold-bath3.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'リラクゼーションラウンジ',
          indoor: true,
          outdoor: false,
          images: ['/rest3.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '岩盤浴', 'エステ', 'レストラン', '駐車場'],
    opening_hours: {
      monday: { open: '10:00', close: '09:00' },
      tuesday: { open: '10:00', close: '09:00' },
      wednesday: { open: '10:00', close: '09:00' },
      thursday: { open: '10:00', close: '09:00' },
      friday: { open: '10:00', close: '09:00' },
      saturday: { open: '10:00', close: '09:00' },
      sunday: { open: '10:00', close: '09:00' }
    },
    pricing: {
      adult: 2970,
      child: 1430,
      senior: 2420,
      special_offers: ['平日割引', '会員特典']
    },
    contact: {
      phone: '045-440-4126',
      website: 'https://www.skyspa.co.jp/',
      email: 'info@skyspa.co.jp'
    },
    ratings: {
      overall: 4.4,
      cleanliness: 4.5,
      facilities: 4.6,
      value: 4.1,
      review_count: 2300
    },
    images: {
      exterior: ['/exterior3.jpg'],
      interior: ['/interior3.jpg'],
      sauna_room: ['/sauna4.jpg', '/sauna5.jpg'],
      cold_bath: ['/cold-bath3.jpg'],
      rest_area: ['/rest3.jpg']
    },
    reviews: []
  },
  {
    id: '4',
    name: 'サウナイキタイ',
    address: '東京都新宿区歌舞伎町1-1-19',
    latitude: 35.6969,
    longitude: 139.7031,
    description: '新宿歌舞伎町の老舗サウナ。昭和レトロな雰囲気と本格的なフィンランドサウナで多くのサウナーに愛される名店。',
    facilities: {
      sauna_rooms: [
        {
          name: 'メインサウナ',
          temperature: 100,
          humidity: 8,
          capacity: 40,
          type: 'ドライサウナ',
          images: ['/sauna6.jpg']
        }
      ],
      cold_baths: [
        {
          name: '名物水風呂',
          temperature: 15,
          depth: 1.3,
          type: '地下水',
          images: ['/cold-bath4.jpg']
        }
      ],
      rest_areas: [
        {
          name: '休憩室',
          indoor: true,
          outdoor: false,
          images: ['/rest4.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '24時間営業', '宿泊可能', '食事処', 'マッサージ'],
    opening_hours: {
      monday: { open: '00:00', close: '24:00' },
      tuesday: { open: '00:00', close: '24:00' },
      wednesday: { open: '00:00', close: '24:00' },
      thursday: { open: '00:00', close: '24:00' },
      friday: { open: '00:00', close: '24:00' },
      saturday: { open: '00:00', close: '24:00' },
      sunday: { open: '00:00', close: '24:00' }
    },
    pricing: {
      adult: 1320,
      child: 0,
      senior: 1100,
      special_offers: ['深夜料金', '会員割引']
    },
    contact: {
      phone: '03-3207-5547',
      website: 'https://sauna-ikitai.com/',
      email: 'info@sauna-ikitai.com'
    },
    ratings: {
      overall: 4.8,
      cleanliness: 4.6,
      facilities: 4.7,
      value: 4.9,
      review_count: 4500
    },
    images: {
      exterior: ['/exterior4.jpg'],
      interior: ['/interior4.jpg'],
      sauna_room: ['/sauna6.jpg'],
      cold_bath: ['/cold-bath4.jpg'],
      rest_area: ['/rest4.jpg']
    },
    reviews: []
  },
  {
    id: '5',
    name: 'ニューウイング',
    address: '東京都渋谷区宇田川町32-12',
    latitude: 35.6617,
    longitude: 139.6955,
    description: '渋谷センター街の隠れた名店。コンパクトながら質の高いサウナと水風呂で地元サウナーに愛される。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ドライサウナ',
          temperature: 92,
          humidity: 12,
          capacity: 15,
          type: 'ドライサウナ',
          images: ['/sauna7.jpg']
        }
      ],
      cold_baths: [
        {
          name: '水風呂',
          temperature: 18,
          depth: 1.1,
          type: 'チラー冷却',
          images: ['/cold-bath5.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'テレビ付き休憩エリア',
          indoor: true,
          outdoor: false,
          images: ['/rest5.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', 'テレビ', '食事処', 'マッサージ'],
    opening_hours: {
      monday: { open: '15:00', close: '10:00' },
      tuesday: { open: '15:00', close: '10:00' },
      wednesday: { open: '15:00', close: '10:00' },
      thursday: { open: '15:00', close: '10:00' },
      friday: { open: '15:00', close: '10:00' },
      saturday: { open: '15:00', close: '10:00' },
      sunday: { open: '15:00', close: '10:00' }
    },
    pricing: {
      adult: 1650,
      child: 0,
      senior: 1430,
      special_offers: ['学生割引', '深夜料金']
    },
    contact: {
      phone: '03-3461-1126',
      website: 'https://newwing-shibuya.com/',
      email: 'info@newwing.com'
    },
    ratings: {
      overall: 4.3,
      cleanliness: 4.2,
      facilities: 4.0,
      value: 4.6,
      review_count: 1200
    },
    images: {
      exterior: ['/exterior5.jpg'],
      interior: ['/interior5.jpg'],
      sauna_room: ['/sauna7.jpg'],
      cold_bath: ['/cold-bath5.jpg'],
      rest_area: ['/rest5.jpg']
    },
    reviews: []
  },
  {
    id: '6',
    name: '大江戸温泉物語',
    address: '東京都江東区青海2-6-3',
    latitude: 35.6197,
    longitude: 139.7754,
    description: 'お台場の温泉テーマパーク。江戸の町並みを再現した館内で、温泉とサウナを楽しめる家族向け施設。',
    facilities: {
      sauna_rooms: [
        {
          name: '大江戸サウナ',
          temperature: 85,
          humidity: 15,
          capacity: 30,
          type: 'ドライサウナ',
          images: ['/sauna8.jpg']
        }
      ],
      cold_baths: [
        {
          name: '冷水風呂',
          temperature: 19,
          depth: 1.0,
          type: '温泉水',
          images: ['/cold-bath6.jpg']
        }
      ],
      rest_areas: [
        {
          name: '畳の休憩所',
          indoor: true,
          outdoor: false,
          images: ['/rest6.jpg']
        },
        {
          name: '足湯テラス',
          indoor: false,
          outdoor: true,
          images: ['/rest7.jpg']
        }
      ]
    },
    amenities: ['温泉', '岩盤浴', 'エステ', 'レストラン', '駐車場', 'お土産'],
    opening_hours: {
      monday: { open: '11:00', close: '02:00' },
      tuesday: { open: '11:00', close: '02:00' },
      wednesday: { open: '11:00', close: '02:00' },
      thursday: { open: '11:00', close: '02:00' },
      friday: { open: '11:00', close: '09:00' },
      saturday: { open: '11:00', close: '09:00' },
      sunday: { open: '11:00', close: '02:00' }
    },
    pricing: {
      adult: 2988,
      child: 1078,
      senior: 2588,
      special_offers: ['平日割引', 'ナイター料金', '家族割引']
    },
    contact: {
      phone: '03-5500-1126',
      website: 'https://www.ooedoonsen.jp/',
      email: 'info@ooedoonsen.jp'
    },
    ratings: {
      overall: 4.1,
      cleanliness: 4.3,
      facilities: 4.4,
      value: 3.8,
      review_count: 5200
    },
    images: {
      exterior: ['/exterior6.jpg'],
      interior: ['/interior6.jpg'],
      sauna_room: ['/sauna8.jpg'],
      cold_bath: ['/cold-bath6.jpg'],
      rest_area: ['/rest6.jpg', '/rest7.jpg']
    },
    reviews: []
  },
  {
    id: '7',
    name: 'サウナ&カプセルホテル ダンディ',
    address: '東京都台東区上野4-2-1',
    latitude: 35.7077,
    longitude: 139.7740,
    description: '上野駅すぐの老舗カプセルホテル併設サウナ。リーズナブルな料金で本格的なサウナと宿泊が楽しめる。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ダンディサウナ',
          temperature: 95,
          humidity: 10,
          capacity: 20,
          type: 'ドライサウナ',
          images: ['/sauna9.jpg']
        }
      ],
      cold_baths: [
        {
          name: '水風呂',
          temperature: 16,
          depth: 1.2,
          type: 'チラー冷却',
          images: ['/cold-bath7.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'テレビ付きリクライナー',
          indoor: true,
          outdoor: false,
          images: ['/rest8.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '宿泊可能', 'レストラン', 'マッサージ', 'コインランドリー'],
    opening_hours: {
      monday: { open: '00:00', close: '24:00' },
      tuesday: { open: '00:00', close: '24:00' },
      wednesday: { open: '00:00', close: '24:00' },
      thursday: { open: '00:00', close: '24:00' },
      friday: { open: '00:00', close: '24:00' },
      saturday: { open: '00:00', close: '24:00' },
      sunday: { open: '00:00', close: '24:00' }
    },
    pricing: {
      adult: 1430,
      child: 0,
      senior: 1210,
      special_offers: ['宿泊セット', 'リピーター割引']
    },
    contact: {
      phone: '03-3833-7251',
      website: 'https://dandy-ueno.com/',
      email: 'info@dandy-ueno.com'
    },
    ratings: {
      overall: 4.0,
      cleanliness: 3.9,
      facilities: 4.1,
      value: 4.4,
      review_count: 890
    },
    images: {
      exterior: ['/exterior7.jpg'],
      interior: ['/interior7.jpg'],
      sauna_room: ['/sauna9.jpg'],
      cold_bath: ['/cold-bath7.jpg'],
      rest_area: ['/rest8.jpg']
    },
    reviews: []
  },
  {
    id: '8',
    name: 'RAKU SPA Cafe 鶴見',
    address: '神奈川県横浜市鶴見区元宮2-1-39',
    latitude: 35.5096,
    longitude: 139.6506,
    description: '24時間営業の天然温泉とサウナ施設。岩盤浴やカフェも併設し、一日中ゆったり過ごせる。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ロウリュサウナ',
          temperature: 90,
          humidity: 20,
          capacity: 25,
          type: 'ドライサウナ',
          images: ['/sauna10.jpg']
        },
        {
          name: '塩サウナ',
          temperature: 65,
          humidity: 80,
          capacity: 10,
          type: 'スチームサウナ',
          images: ['/sauna11.jpg']
        }
      ],
      cold_baths: [
        {
          name: '極冷水風呂',
          temperature: 13,
          depth: 1.1,
          type: 'チラー冷却',
          images: ['/cold-bath8.jpg']
        }
      ],
      rest_areas: [
        {
          name: '岩盤浴エリア',
          indoor: true,
          outdoor: false,
          images: ['/rest9.jpg']
        },
        {
          name: '露天休憩エリア',
          indoor: false,
          outdoor: true,
          images: ['/rest10.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '天然温泉', '岩盤浴', 'カフェ', '駐車場', '24時間営業'],
    opening_hours: {
      monday: { open: '00:00', close: '24:00' },
      tuesday: { open: '00:00', close: '24:00' },
      wednesday: { open: '00:00', close: '24:00' },
      thursday: { open: '00:00', close: '24:00' },
      friday: { open: '00:00', close: '24:00' },
      saturday: { open: '00:00', close: '24:00' },
      sunday: { open: '00:00', close: '24:00' }
    },
    pricing: {
      adult: 1430,
      child: 715,
      senior: 1210,
      special_offers: ['深夜料金', '会員割引', '岩盤浴セット']
    },
    contact: {
      phone: '045-642-4126',
      website: 'https://rakuspa.com/',
      email: 'tsurumi@rakuspa.com'
    },
    ratings: {
      overall: 4.5,
      cleanliness: 4.6,
      facilities: 4.7,
      value: 4.3,
      review_count: 1850
    },
    images: {
      exterior: ['/exterior8.jpg'],
      interior: ['/interior8.jpg'],
      sauna_room: ['/sauna10.jpg', '/sauna11.jpg'],
      cold_bath: ['/cold-bath8.jpg'],
      rest_area: ['/rest9.jpg', '/rest10.jpg']
    },
    reviews: []
  },
  {
    id: '9',
    name: 'サウナしきじ',
    address: '静岡県静岡市駿河区敷地2-25-1',
    latitude: 34.9756,
    longitude: 138.3912,
    description: '静岡の名店中の名店。薪で焚くサウナと富士山の伏流水を使った水風呂で、最高のととのい体験を提供。',
    facilities: {
      sauna_rooms: [
        {
          name: '薪サウナ',
          temperature: 98,
          humidity: 5,
          capacity: 12,
          type: 'ドライサウナ',
          images: ['/sauna12.jpg']
        }
      ],
      cold_baths: [
        {
          name: '富士山伏流水風呂',
          temperature: 14,
          depth: 1.4,
          type: '天然水',
          images: ['/cold-bath9.jpg']
        }
      ],
      rest_areas: [
        {
          name: '森林外気浴',
          indoor: false,
          outdoor: true,
          images: ['/rest11.jpg']
        }
      ]
    },
    amenities: ['薪サウナ', '天然水', '外気浴', '食事処', '駐車場'],
    opening_hours: {
      monday: { open: '12:00', close: '22:00' },
      tuesday: { open: '12:00', close: '22:00' },
      wednesday: { open: '12:00', close: '22:00' },
      thursday: { open: '12:00', close: '22:00' },
      friday: { open: '12:00', close: '22:00' },
      saturday: { open: '10:00', close: '22:00' },
      sunday: { open: '10:00', close: '22:00' }
    },
    pricing: {
      adult: 1800,
      child: 900,
      senior: 1500,
      special_offers: ['平日割引', 'リピーター特典']
    },
    contact: {
      phone: '054-237-8100',
      website: 'https://shikiji.jp/',
      email: 'info@shikiji.jp'
    },
    ratings: {
      overall: 4.9,
      cleanliness: 4.8,
      facilities: 5.0,
      value: 4.7,
      review_count: 6800
    },
    images: {
      exterior: ['/exterior9.jpg'],
      interior: ['/interior9.jpg'],
      sauna_room: ['/sauna12.jpg'],
      cold_bath: ['/cold-bath9.jpg'],
      rest_area: ['/rest11.jpg']
    },
    reviews: []
  },
  {
    id: '10',
    name: 'スパ&ホテル 舞浜ユーラシア',
    address: '千葉県浦安市千鳥15-1',
    latitude: 35.6344,
    longitude: 139.8846,
    description: 'ディズニーリゾート近くの24時間スパ。テーマパークの帰りに疲れを癒す最適な施設。',
    facilities: {
      sauna_rooms: [
        {
          name: 'フィンランドサウナ',
          temperature: 87,
          humidity: 18,
          capacity: 35,
          type: 'ドライサウナ',
          images: ['/sauna13.jpg']
        },
        {
          name: 'ミストサウナ',
          temperature: 42,
          humidity: 95,
          capacity: 20,
          type: 'スチームサウナ',
          images: ['/sauna14.jpg']
        }
      ],
      cold_baths: [
        {
          name: '冷水風呂',
          temperature: 16,
          depth: 1.0,
          type: 'チラー冷却',
          images: ['/cold-bath10.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'リクライニングエリア',
          indoor: true,
          outdoor: false,
          images: ['/rest12.jpg']
        },
        {
          name: 'テラス休憩所',
          indoor: false,
          outdoor: true,
          images: ['/rest13.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '24時間営業', '宿泊可能', 'レストラン', '駐車場', 'エステ'],
    opening_hours: {
      monday: { open: '00:00', close: '24:00' },
      tuesday: { open: '00:00', close: '24:00' },
      wednesday: { open: '00:00', close: '24:00' },
      thursday: { open: '00:00', close: '24:00' },
      friday: { open: '00:00', close: '24:00' },
      saturday: { open: '00:00', close: '24:00' },
      sunday: { open: '00:00', close: '24:00' }
    },
    pricing: {
      adult: 2750,
      child: 1375,
      senior: 2200,
      special_offers: ['深夜料金', '宿泊セット', 'ディズニー帰り割引']
    },
    contact: {
      phone: '047-304-4126',
      website: 'https://www.urayasu-eurasia.com/',
      email: 'info@urayasu-eurasia.com'
    },
    ratings: {
      overall: 4.2,
      cleanliness: 4.4,
      facilities: 4.3,
      value: 3.9,
      review_count: 3100
    },
    images: {
      exterior: ['/exterior10.jpg'],
      interior: ['/interior10.jpg'],
      sauna_room: ['/sauna13.jpg', '/sauna14.jpg'],
      cold_bath: ['/cold-bath10.jpg'],
      rest_area: ['/rest12.jpg', '/rest13.jpg']
    },
    reviews: []
  },
  {
    id: '11',
    name: '湯乃泉 草加健康センター',
    address: '埼玉県草加市栄町3-4-17',
    latitude: 35.8256,
    longitude: 139.8044,
    description: '埼玉の老舗健康センター。昔ながらの銭湯風情とモダンなサウナが融合した地域密着型施設。',
    facilities: {
      sauna_rooms: [
        {
          name: '高温サウナ',
          temperature: 94,
          humidity: 12,
          capacity: 18,
          type: 'ドライサウナ',
          images: ['/sauna15.jpg']
        },
        {
          name: '塩サウナ',
          temperature: 60,
          humidity: 70,
          capacity: 8,
          type: 'スチームサウナ',
          images: ['/sauna16.jpg']
        }
      ],
      cold_baths: [
        {
          name: '地下水風呂',
          temperature: 17,
          depth: 1.1,
          type: '地下水',
          images: ['/cold-bath11.jpg']
        }
      ],
      rest_areas: [
        {
          name: '和室休憩室',
          indoor: true,
          outdoor: false,
          images: ['/rest14.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '食堂', 'マッサージ', '理髪店', '駐車場'],
    opening_hours: {
      monday: { open: '10:00', close: '24:00' },
      tuesday: { open: '10:00', close: '24:00' },
      wednesday: { open: '10:00', close: '24:00' },
      thursday: { open: '10:00', close: '24:00' },
      friday: { open: '10:00', close: '24:00' },
      saturday: { open: '10:00', close: '24:00' },
      sunday: { open: '10:00', close: '24:00' }
    },
    pricing: {
      adult: 850,
      child: 430,
      senior: 700,
      special_offers: ['回数券', 'シニア割引', '平日割引']
    },
    contact: {
      phone: '048-941-2619',
      website: 'https://yunosen-soka.com/',
      email: 'info@yunosen-soka.com'
    },
    ratings: {
      overall: 4.0,
      cleanliness: 3.8,
      facilities: 3.9,
      value: 4.5,
      review_count: 680
    },
    images: {
      exterior: ['/exterior11.jpg'],
      interior: ['/interior11.jpg'],
      sauna_room: ['/sauna15.jpg', '/sauna16.jpg'],
      cold_bath: ['/cold-bath11.jpg'],
      rest_area: ['/rest14.jpg']
    },
    reviews: []
  },
  {
    id: '12',
    name: 'サウナ・スパ健康ランド 王禅寺',
    address: '神奈川県川崎市麻生区王禅寺1220',
    latitude: 35.5923,
    longitude: 139.5234,
    description: '川崎の老舗健康ランド。広大な敷地に様々なお風呂とサウナ、充実したアミューズメント施設。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ロウリュサウナ',
          temperature: 88,
          humidity: 22,
          capacity: 45,
          type: 'ドライサウナ',
          images: ['/sauna17.jpg']
        },
        {
          name: 'スチームサウナ',
          temperature: 48,
          humidity: 100,
          capacity: 15,
          type: 'スチームサウナ',
          images: ['/sauna18.jpg']
        },
        {
          name: '塩サウナ',
          temperature: 55,
          humidity: 85,
          capacity: 10,
          type: 'スチームサウナ',
          images: ['/sauna19.jpg']
        }
      ],
      cold_baths: [
        {
          name: '冷水風呂',
          temperature: 15,
          depth: 1.2,
          type: 'チラー冷却',
          images: ['/cold-bath12.jpg']
        }
      ],
      rest_areas: [
        {
          name: '大広間休憩室',
          indoor: true,
          outdoor: false,
          images: ['/rest15.jpg']
        },
        {
          name: '屋上庭園',
          indoor: false,
          outdoor: true,
          images: ['/rest16.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', 'カラオケ', 'ゲームコーナー', 'レストラン', '宿泊可能', '駐車場'],
    opening_hours: {
      monday: { open: '09:00', close: '02:00' },
      tuesday: { open: '09:00', close: '02:00' },
      wednesday: { open: '09:00', close: '02:00' },
      thursday: { open: '09:00', close: '02:00' },
      friday: { open: '09:00', close: '02:00' },
      saturday: { open: '09:00', close: '02:00' },
      sunday: { open: '09:00', close: '02:00' }
    },
    pricing: {
      adult: 1980,
      child: 990,
      senior: 1680,
      special_offers: ['平日割引', '深夜料金', '宿泊セット']
    },
    contact: {
      phone: '044-951-4126',
      website: 'https://ozenji-spa.com/',
      email: 'info@ozenji-spa.com'
    },
    ratings: {
      overall: 4.1,
      cleanliness: 4.0,
      facilities: 4.3,
      value: 4.0,
      review_count: 2400
    },
    images: {
      exterior: ['/exterior12.jpg'],
      interior: ['/interior12.jpg'],
      sauna_room: ['/sauna17.jpg', '/sauna18.jpg', '/sauna19.jpg'],
      cold_bath: ['/cold-bath12.jpg'],
      rest_area: ['/rest15.jpg', '/rest16.jpg']
    },
    reviews: []
  },
  {
    id: '13',
    name: 'サウナセンター大泉',
    address: '東京都練馬区東大泉7-34-32',
    latitude: 35.7544,
    longitude: 139.5956,
    description: '練馬の隠れた名店。昭和の雰囲気を残すアットホームなサウナで、常連客に愛され続ける老舗。',
    facilities: {
      sauna_rooms: [
        {
          name: 'メインサウナ',
          temperature: 96,
          humidity: 8,
          capacity: 16,
          type: 'ドライサウナ',
          images: ['/sauna20.jpg']
        }
      ],
      cold_baths: [
        {
          name: '井戸水風呂',
          temperature: 18,
          depth: 1.3,
          type: '井戸水',
          images: ['/cold-bath13.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'テレビルーム',
          indoor: true,
          outdoor: false,
          images: ['/rest17.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', 'テレビ', '食事処', 'マッサージ', '理髪店'],
    opening_hours: {
      monday: { open: '15:00', close: '24:00' },
      tuesday: { open: '15:00', close: '24:00' },
      wednesday: { open: '15:00', close: '24:00' },
      thursday: { open: '15:00', close: '24:00' },
      friday: { open: '15:00', close: '01:00' },
      saturday: { open: '13:00', close: '01:00' },
      sunday: { open: '13:00', close: '24:00' }
    },
    pricing: {
      adult: 1200,
      child: 0,
      senior: 1000,
      special_offers: ['会員割引', '深夜料金', '回数券']
    },
    contact: {
      phone: '03-3922-4126',
      website: 'https://oizumi-sauna.com/',
      email: 'info@oizumi-sauna.com'
    },
    ratings: {
      overall: 4.6,
      cleanliness: 4.4,
      facilities: 4.2,
      value: 4.8,
      review_count: 920
    },
    images: {
      exterior: ['/exterior13.jpg'],
      interior: ['/interior13.jpg'],
      sauna_room: ['/sauna20.jpg'],
      cold_bath: ['/cold-bath13.jpg'],
      rest_area: ['/rest17.jpg']
    },
    reviews: []
  },
  {
    id: '14',
    name: 'アクアイグニス多摩 天然温泉',
    address: '東京都多摩市南野3-15-1',
    latitude: 35.6234,
    longitude: 139.4567,
    description: '多摩ニュータウンの天然温泉施設。地下1500mから湧き出る良質な温泉と本格サウナでリフレッシュ。',
    facilities: {
      sauna_rooms: [
        {
          name: '天然温泉サウナ',
          temperature: 89,
          humidity: 16,
          capacity: 22,
          type: 'ドライサウナ',
          images: ['/sauna21.jpg']
        },
        {
          name: 'ハーブスチーム',
          temperature: 44,
          humidity: 98,
          capacity: 12,
          type: 'スチームサウナ',
          images: ['/sauna22.jpg']
        }
      ],
      cold_baths: [
        {
          name: '天然水風呂',
          temperature: 16,
          depth: 1.0,
          type: '天然水',
          images: ['/cold-bath14.jpg']
        }
      ],
      rest_areas: [
        {
          name: '露天休憩エリア',
          indoor: false,
          outdoor: true,
          images: ['/rest18.jpg']
        },
        {
          name: 'リラクゼーションルーム',
          indoor: true,
          outdoor: false,
          images: ['/rest19.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', '天然温泉', 'エステ', 'レストラン', '駐車場', '岩盤浴'],
    opening_hours: {
      monday: { open: '10:00', close: '23:00' },
      tuesday: { open: '10:00', close: '23:00' },
      wednesday: { open: '10:00', close: '23:00' },
      thursday: { open: '10:00', close: '23:00' },
      friday: { open: '10:00', close: '24:00' },
      saturday: { open: '09:00', close: '24:00' },
      sunday: { open: '09:00', close: '23:00' }
    },
    pricing: {
      adult: 1650,
      child: 825,
      senior: 1430,
      special_offers: ['平日割引', '温泉セット', '岩盤浴セット']
    },
    contact: {
      phone: '042-400-4126',
      website: 'https://aqua-ignis-tama.com/',
      email: 'tama@aqua-ignis.jp'
    },
    ratings: {
      overall: 4.3,
      cleanliness: 4.5,
      facilities: 4.4,
      value: 4.1,
      review_count: 1560
    },
    images: {
      exterior: ['/exterior14.jpg'],
      interior: ['/interior14.jpg'],
      sauna_room: ['/sauna21.jpg', '/sauna22.jpg'],
      cold_bath: ['/cold-bath14.jpg'],
      rest_area: ['/rest18.jpg', '/rest19.jpg']
    },
    reviews: []
  },
  {
    id: '15',
    name: 'サウナ東京',
    address: '東京都中央区日本橋茅場町2-17-4',
    latitude: 35.6795,
    longitude: 139.7756,
    description: '茅場町の老舗サウナ。金融街で働くビジネスマンに愛され続ける、都心のオアシス的存在。',
    facilities: {
      sauna_rooms: [
        {
          name: 'ビジネスサウナ',
          temperature: 93,
          humidity: 10,
          capacity: 28,
          type: 'ドライサウナ',
          images: ['/sauna23.jpg']
        }
      ],
      cold_baths: [
        {
          name: '都心の水風呂',
          temperature: 17,
          depth: 1.1,
          type: 'チラー冷却',
          images: ['/cold-bath15.jpg']
        }
      ],
      rest_areas: [
        {
          name: 'ビジネス休憩室',
          indoor: true,
          outdoor: false,
          images: ['/rest20.jpg']
        }
      ]
    },
    amenities: ['ロウリュ', 'Wi-Fi', 'ビジネスセンター', '食事処', 'コインランドリー'],
    opening_hours: {
      monday: { open: '15:00', close: '10:00' },
      tuesday: { open: '15:00', close: '10:00' },
      wednesday: { open: '15:00', close: '10:00' },
      thursday: { open: '15:00', close: '10:00' },
      friday: { open: '15:00', close: '10:00' },
      saturday: { open: '15:00', close: '10:00' },
      sunday: { open: '15:00', close: '10:00' }
    },
    pricing: {
      adult: 1540,
      child: 0,
      senior: 1320,
      special_offers: ['ビジネス会員', '深夜料金', '平日割引']
    },
    contact: {
      phone: '03-3669-4126',
      website: 'https://sauna-tokyo.jp/',
      email: 'info@sauna-tokyo.jp'
    },
    ratings: {
      overall: 4.2,
      cleanliness: 4.1,
      facilities: 4.0,
      value: 4.3,
      review_count: 1340
    },
    images: {
      exterior: ['/exterior15.jpg'],
      interior: ['/interior15.jpg'],
      sauna_room: ['/sauna23.jpg'],
      cold_bath: ['/cold-bath15.jpg'],
      rest_area: ['/rest20.jpg']
    },
    reviews: []
  }
];

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: '湯河原 懐石料理 青竹',
    address: '神奈川県足柄下郡湯河原町宮上566',
    latitude: 35.1580,
    longitude: 139.1045,
    distance_from_sauna: 850,
    cuisine_type: '懐石料理',
    price_range: '¥¥¥',
    description: '湯河原の四季を味わう本格懐石料理。新鮮な相模湾の海の幸と地元野菜を使用した繊細な料理をお楽しみいただけます。',
    opening_hours: {
      monday: { open: '11:30', close: '14:30' },
      tuesday: { open: '11:30', close: '14:30' },
      wednesday: { open: '11:30', close: '14:30' },
      thursday: { open: '11:30', close: '14:30' },
      friday: { open: '11:30', close: '21:00' },
      saturday: { open: '11:30', close: '21:00' },
      sunday: { open: '11:30', close: '21:00' }
    },
    contact: {
      phone: '0465-62-3456',
      website: 'https://aotake-yugawara.jp',
      reservation_url: 'https://aotake-yugawara.jp/reservation'
    },
    ratings: {
      overall: 4.6,
      food: 4.8,
      service: 4.7,
      atmosphere: 4.5,
      value: 4.2,
      review_count: 340
    },
    images: ['/restaurant1.jpg'],
    menu_highlights: ['季節の懐石コース', '金目鯛煮付け', '相模湾海鮮丼'],
    special_features: ['個室あり', '駐車場完備', 'バリアフリー']
  },
  {
    id: '2',
    name: 'らーめん 一風堂 池袋店',
    address: '東京都豊島区南池袋1-21-4',
    latitude: 35.7289,
    longitude: 139.7104,
    distance_from_sauna: 320,
    cuisine_type: 'ラーメン',
    price_range: '¥',
    description: 'サウナ後の塩分補給に最適な博多とんこつラーメン。深夜まで営業しているのでサウナ後の一杯にぴったり。',
    opening_hours: {
      monday: { open: '11:00', close: '02:00' },
      tuesday: { open: '11:00', close: '02:00' },
      wednesday: { open: '11:00', close: '02:00' },
      thursday: { open: '11:00', close: '02:00' },
      friday: { open: '11:00', close: '03:00' },
      saturday: { open: '11:00', close: '03:00' },
      sunday: { open: '11:00', close: '02:00' }
    },
    contact: {
      phone: '03-3981-6888',
      website: 'https://www.ippudo.com/',
      reservation_url: ''
    },
    ratings: {
      overall: 4.2,
      food: 4.3,
      service: 4.1,
      atmosphere: 4.0,
      value: 4.4,
      review_count: 2100
    },
    images: ['/restaurant2.jpg'],
    menu_highlights: ['白丸元味', '赤丸新味', 'チャーシュー麺'],
    special_features: ['深夜営業', 'カウンター席', 'テイクアウト可']
  },
  {
    id: '3',
    name: '焼肉 牛角 池袋東口店',
    address: '東京都豊島区南池袋1-19-6',
    latitude: 35.7285,
    longitude: 139.7108,
    distance_from_sauna: 420,
    cuisine_type: '焼肉',
    price_range: '¥¥',
    description: 'サウナでカロリー消費した後にぴったりの焼肉店。高品質な国産牛とサウナ後の疲れを癒すビールが絶品。',
    opening_hours: {
      monday: { open: '17:00', close: '24:00' },
      tuesday: { open: '17:00', close: '24:00' },
      wednesday: { open: '17:00', close: '24:00' },
      thursday: { open: '17:00', close: '24:00' },
      friday: { open: '17:00', close: '01:00' },
      saturday: { open: '17:00', close: '01:00' },
      sunday: { open: '17:00', close: '24:00' }
    },
    contact: {
      phone: '03-3984-1129',
      website: 'https://www.gyukaku.ne.jp/',
      reservation_url: 'https://www.gyukaku.ne.jp/reservation'
    },
    ratings: {
      overall: 4.0,
      food: 4.1,
      service: 3.9,
      atmosphere: 4.0,
      value: 4.0,
      review_count: 1580
    },
    images: ['/restaurant3.jpg'],
    menu_highlights: ['特選カルビ', 'ハラミ', 'サウナーセット'],
    special_features: ['食べ放題', '飲み放題', '個室あり']
  }
];