export interface SaunaRoom {
  name: string;
  temperature: number;
  humidity: number;
  capacity: number;
  type: string;
  images: string[];
}

export interface ColdBath {
  name: string;
  temperature: number;
  depth: number;
  type: string;
  images: string[];
}

export interface RestArea {
  name: string;
  indoor: boolean;
  outdoor: boolean;
  images: string[];
}

export interface Facilities {
  sauna_rooms: SaunaRoom[];
  cold_baths: ColdBath[];
  rest_areas: RestArea[];
}

export interface OpeningHours {
  monday: { open: string; close: string };
  tuesday: { open: string; close: string };
  wednesday: { open: string; close: string };
  thursday: { open: string; close: string };
  friday: { open: string; close: string };
  saturday: { open: string; close: string };
  sunday: { open: string; close: string };
}

export interface Pricing {
  adult: number;
  child: number;
  senior: number;
  special_offers: string[];
}

export interface Contact {
  phone: string;
  website: string;
  email?: string;
  reservation_url?: string;
}

export interface Ratings {
  overall: number;
  cleanliness?: number;
  facilities?: number;
  value: number;
  review_count: number;
  food?: number;
  service?: number;
  atmosphere?: number;
}

export interface Images {
  exterior: string[];
  interior: string[];
  sauna_room: string[];
  cold_bath: string[];
  rest_area: string[];
}

export interface Review {
  id: string;
  user_id: string;
  rating: number;
  comment: string;
  visit_date: string;
  created_at: string;
}

export interface Sauna {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  facilities: Facilities;
  amenities: string[];
  opening_hours: OpeningHours;
  pricing: Pricing;
  contact: Contact;
  ratings: Ratings;
  images: Images;
  reviews: Review[];
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance_from_sauna: number;
  cuisine_type: string;
  price_range: string;
  description: string;
  opening_hours: OpeningHours;
  contact: Contact;
  ratings: Ratings;
  images: string[];
  menu_highlights: string[];
  special_features: string[];
}

export interface SearchFilters {
  location: {
    prefecture: string;
    city: string;
    address: string;
    radius_km: number;
  };
  sauna_filters: {
    min_sauna_temp: number;
    max_sauna_temp: number;
    min_cold_bath_temp: number;
    max_cold_bath_temp: number;
    outdoor_bath: boolean;
    rest_area_outdoor: boolean;
    price_range: [number, number];
  };
  restaurant_filters: {
    cuisine_types: string[];
    price_range: string;
    distance_from_sauna_km: number;
    min_rating: number;
  };
}