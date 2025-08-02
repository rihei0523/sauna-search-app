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