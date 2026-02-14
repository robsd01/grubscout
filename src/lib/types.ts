export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  role: "consumer" | "business_owner" | "admin";
  loyalty_points: number;
  loyalty_level: string;
  created_at: string;
}

export interface Truck {
  id: string;
  owner_id: string | null;
  name: string;
  cuisine: string;
  description: string | null;
  image_url: string | null;
  emoji: string | null;
  phone: string | null;
  hours: string | null;
  price_range: "$" | "$$" | "$$$" | null;
  status: "open" | "closed";
  tags: string[];
  moods: string[];
  avg_wait: string | null;
  latitude: number | null;
  longitude: number | null;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  truck_id: string;
  name: string;
  price: number;
  popular: boolean;
  sort_order: number;
}

export interface Special {
  id: string;
  truck_id: string;
  title: string;
  description: string | null;
  code: string | null;
  expires_at: string | null;
  is_active: boolean;
}

export interface Review {
  id: string;
  truck_id: string;
  user_id: string;
  rating: number;
  text: string | null;
  helpful_count: number;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  truck_count: number;
  featured: boolean;
  created_at: string;
}

export interface FeedPost {
  id: string;
  truck_id: string;
  type: "flash_deal" | "photo" | "location" | "announcement";
  text: string | null;
  deal_code: string | null;
  expires_at: string | null;
  photo_url: string | null;
  location: string | null;
  like_count: number;
  comment_count: number;
  created_at: string;
}

export interface Follow {
  user_id: string;
  truck_id: string;
  notifications_on: boolean;
  deals_and_coupons: boolean;
  nearby_alerts: boolean;
  menu_updates: boolean;
  announcements: boolean;
  nearby_distance: string;
  created_at: string;
}

export interface PostLike {
  user_id: string;
  post_id: string;
  created_at: string;
}
