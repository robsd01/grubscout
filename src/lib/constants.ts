export const BRAND = {
  name: "GrubScout",
  tagline: "Find. Follow. Feast.",
} as const;

export const MOODS = [
  { id: "comfort", label: "Comfort Food", icon: "\u{1FAD5}", color: "#FFB347" },
  { id: "spicy", label: "Something Spicy", icon: "\u{1F336}\u{FE0F}", color: "#EF4444" },
  { id: "quick", label: "Quick Bite", icon: "\u26A1", color: "#3B82F6" },
  { id: "healthy", label: "Healthy", icon: "\u{1F957}", color: "#00D9A5" },
  { id: "adventurous", label: "Surprise Me", icon: "\u{1F3B2}", color: "#8B5CF6" },
  { id: "sweet", label: "Sweet Tooth", icon: "\u{1F370}", color: "#EC4899" },
  { id: "hearty", label: "Big & Hearty", icon: "\u{1F356}", color: "#D4410F" },
  { id: "brunch", label: "Brunch Vibes", icon: "\u2600\u{FE0F}", color: "#FFB347" },
] as const;

export const CUISINE_FILTERS = [
  "All",
  "BBQ",
  "Tacos",
  "Pizza",
  "Vegan",
  "Fusion",
  "Breakfast",
  "Desserts",
] as const;

export const LOYALTY_LEVELS = [
  { name: "Explorer", min: 0, icon: "\u{1F50D}", perks: "Basic member" },
  { name: "Foodie", min: 500, icon: "\u{1F37D}\u{FE0F}", perks: "2x points weekdays, early deal access" },
  { name: "VIP Scout", min: 1200, icon: "\u2B50", perks: "Priority alerts, exclusive events, 3x points" },
  { name: "Legend", min: 2500, icon: "\u{1F451}", perks: "Free monthly item, VIP truck events, custom badge" },
] as const;

export const POINT_RULES = [
  { action: "Connect to WiFi", points: 25, icon: "\u{1F4F6}" },
  { action: "Leave a Review", points: 50, icon: "\u2B50" },
  { action: "Try a New Truck", points: 75, icon: "\u{1F195}" },
  { action: "Refer a Friend", points: 100, icon: "\u{1F46B}" },
  { action: "Post a Photo", points: 30, icon: "\u{1F4F8}" },
  { action: "Redeem a Deal", points: 15, icon: "\u{1F3F7}\u{FE0F}" },
] as const;

export const REWARDS = [
  { name: "Free Side Item", cost: 200, icon: "\u{1F35F}" },
  { name: "Skip the Line Pass", cost: 350, icon: "\u26A1" },
  { name: "Free Drink", cost: 150, icon: "\u{1F964}" },
  { name: "10% Off Any Order", cost: 300, icon: "\u{1F3F7}\u{FE0F}" },
  { name: "Free Entree", cost: 800, icon: "\u{1F354}" },
  { name: "VIP Event Access", cost: 500, icon: "\u{1F39F}\u{FE0F}" },
] as const;
