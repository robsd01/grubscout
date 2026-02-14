import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════
// GRUBSCOUT v3 — Complete Platform
// Live Feed • Loyalty • Flash Deals • Mood Discovery • Reviews
// Events • My Trucks • Business Dashboard
// ═══════════════════════════════════════════════════════════════

const BRAND = {
  name: "GrubScout",
  tagline: "Find. Follow. Feast.",
  colors: {
    fire: "#FF5A1F", fireLight: "#FF8A5C", fireDark: "#D4410F",
    charcoal: "#1A1A2E", night: "#16213E", steel: "#0F3460",
    cream: "#FFF8F0", smoke: "#2C2C3E",
    gold: "#FFB347", mint: "#00D9A5", red: "#EF4444",
    purple: "#8B5CF6", blue: "#3B82F6", pink: "#EC4899",
    white: "#FFFFFF", gray100: "#F7F7F8", gray200: "#E8E8EC",
    gray400: "#9999A8", gray600: "#5A5A6E",
  },
};

// ── Food Truck Data ────────────────────────────────────────────
const FOOD_TRUCKS = [
  {
    id: 1, name: "Smokin' Wheels BBQ", cuisine: "BBQ", rating: 4.8, reviews: 342,
    distance: "0.3 mi", image: "🔥", hours: "11AM - 9PM", phone: "(602) 555-0147",
    description: "Award-winning smoked brisket, pulled pork, and ribs. Low & slow since 2019.",
    menu: [
      { name: "Brisket Plate", price: 16.99, popular: true },
      { name: "Pulled Pork Sandwich", price: 12.99 },
      { name: "Smoked Wings (8pc)", price: 14.99, popular: true },
      { name: "Mac & Cheese", price: 6.99 },
      { name: "Cornbread", price: 3.99 },
      { name: "Sweet Tea", price: 2.99 },
    ],
    specials: [
      { title: "🔥 Tuesday Brisket Deal", desc: "Half-pound brisket plate + 2 sides for $14.99", code: "TUESBBQ" },
      { title: "📲 WiFi Welcome", desc: "Connect to our WiFi & get 10% off your first order!", code: "WIFIBBQ" },
    ],
    wifiConnected: 47, tags: ["BBQ", "Southern", "Smoked Meats", "Comfort Food"],
    status: "open", lastSeen: "Live now",
    moods: ["comfort", "hearty", "spicy"],
    priceRange: "$$",
    customerPhotos: 48,
    avgWait: "8 min",
  },
  {
    id: 2, name: "Seoul Street Tacos", cuisine: "Korean-Mexican Fusion", rating: 4.9, reviews: 518,
    distance: "0.7 mi", image: "🌮", hours: "11:30AM - 10PM", phone: "(602) 555-0293",
    description: "Korean-Mexican fusion that'll blow your mind. Kimchi meets carne asada.",
    menu: [
      { name: "Bulgogi Tacos (3)", price: 13.99, popular: true },
      { name: "Kimchi Quesadilla", price: 11.99 },
      { name: "Korean Fried Chicken Burrito", price: 14.99, popular: true },
      { name: "Japchae Nachos", price: 10.99 },
      { name: "Boba Tea", price: 5.99 },
    ],
    specials: [
      { title: "🌮 Taco Tuesday Fusion", desc: "3 bulgogi tacos + boba for $15.99", code: "FUSIONTUE" },
    ],
    wifiConnected: 63, tags: ["Korean", "Mexican", "Fusion", "Tacos", "Spicy"],
    status: "open", lastSeen: "Live now",
    moods: ["adventurous", "spicy", "quick"],
    priceRange: "$$",
    customerPhotos: 89,
    avgWait: "12 min",
  },
  {
    id: 3, name: "The Crêpe Escape", cuisine: "French", rating: 4.7, reviews: 189,
    distance: "1.1 mi", image: "🇫🇷", hours: "8AM - 3PM", phone: "(602) 555-0381",
    description: "Authentic French crêpes, both sweet and savory. Parisian street food in Phoenix.",
    menu: [
      { name: "Nutella & Banana Crêpe", price: 10.99, popular: true },
      { name: "Ham & Gruyère Crêpe", price: 12.99 },
      { name: "Strawberry Cream Crêpe", price: 11.99 },
      { name: "Croque Monsieur Crêpe", price: 13.99, popular: true },
      { name: "French Press Coffee", price: 4.99 },
    ],
    specials: [
      { title: "☀️ Morning Special", desc: "Any crêpe + coffee for $12.99 before 10AM", code: "BONJOUR" },
    ],
    wifiConnected: 22, tags: ["French", "Crêpes", "Breakfast", "Brunch", "Sweet"],
    status: "open", lastSeen: "Live now",
    moods: ["sweet", "brunch", "light"],
    priceRange: "$",
    customerPhotos: 34,
    avgWait: "6 min",
  },
  {
    id: 4, name: "Fired Up Pizza Co.", cuisine: "Pizza", rating: 4.6, reviews: 267,
    distance: "1.4 mi", image: "🍕", hours: "11AM - 11PM", phone: "(602) 555-0462",
    description: "Wood-fired Neapolitan pizza from a custom-built truck oven. 90-second pies.",
    menu: [
      { name: "Margherita", price: 12.99, popular: true },
      { name: "Pepperoni & Hot Honey", price: 14.99, popular: true },
      { name: "Truffle Mushroom", price: 15.99 },
      { name: "Caesar Salad", price: 8.99 },
      { name: "Garlic Knots (6)", price: 6.99 },
    ],
    specials: [
      { title: "🍕 Family Friday", desc: "2 large pies + garlic knots for $29.99", code: "FAMFRI" },
    ],
    wifiConnected: 35, tags: ["Pizza", "Italian", "Wood-Fired", "Family"],
    status: "open", lastSeen: "5 min ago",
    moods: ["comfort", "family", "hearty"],
    priceRange: "$$",
    customerPhotos: 56,
    avgWait: "10 min",
  },
  {
    id: 5, name: "Green Machine", cuisine: "Vegan", rating: 4.5, reviews: 156,
    distance: "1.8 mi", image: "🌱", hours: "10AM - 7PM", phone: "(602) 555-0519",
    description: "100% plant-based comfort food. Proving vegan can be indulgent.",
    menu: [
      { name: "Impossible Smash Burger", price: 13.99, popular: true },
      { name: "Cauliflower Wings", price: 10.99 },
      { name: "Loaded Sweet Potato Fries", price: 9.99, popular: true },
      { name: "Açaí Bowl", price: 12.99 },
      { name: "Cold-Pressed Juice", price: 7.99 },
    ],
    specials: [],
    wifiConnected: 18, tags: ["Vegan", "Plant-Based", "Healthy"],
    status: "closed", lastSeen: "Opens tomorrow 10AM",
    moods: ["healthy", "light", "adventurous"],
    priceRange: "$$",
    customerPhotos: 23,
    avgWait: "7 min",
  },
];

// ── Live Feed Data ─────────────────────────────────────────────
const FEED_POSTS = [
  {
    id: "f1", truckId: 1, truckName: "Smokin' Wheels BBQ", truckImage: "🔥",
    type: "flash_deal", timeAgo: "12 min ago",
    text: "🚨 FLASH DEAL: Free cornbread with any plate for the next 90 minutes! We made extra today.",
    expiresIn: 78, // minutes remaining
    likes: 34, comments: 8,
    dealCode: "FREECORN",
  },
  {
    id: "f2", truckId: 2, truckName: "Seoul Street Tacos", truckImage: "🌮",
    type: "photo", timeAgo: "28 min ago",
    text: "Fresh batch of bulgogi just hit the grill. The smell alone is worth the trip 🤤",
    photoEmoji: "🥩🔥",
    likes: 67, comments: 12,
  },
  {
    id: "f3", truckId: 4, truckName: "Fired Up Pizza Co.", truckImage: "🍕",
    type: "location", timeAgo: "45 min ago",
    text: "Just pulled up to Roosevelt Row! Come grab a fresh pie — we'll be here until 10PM tonight.",
    location: "Roosevelt Row Arts District",
    likes: 23, comments: 5,
  },
  {
    id: "f4", truckId: 3, truckName: "The Crêpe Escape", truckImage: "🇫🇷",
    type: "flash_deal", timeAgo: "1 hr ago",
    text: "☕ First 20 people: FREE upgrade to large French press with any crêpe order!",
    expiresIn: 35,
    remaining: 7,
    likes: 45, comments: 15,
    dealCode: "LARGEPRESS",
  },
  {
    id: "f5", truckId: 2, truckName: "Seoul Street Tacos", truckImage: "🌮",
    type: "announcement", timeAgo: "2 hrs ago",
    text: "🆕 NEW MENU ITEM ALERT: Gochujang Honey Chicken Tacos dropping tomorrow! Be the first to try them.",
    likes: 112, comments: 28,
  },
  {
    id: "f6", truckId: 1, truckName: "Smokin' Wheels BBQ", truckImage: "🔥",
    type: "photo", timeAgo: "3 hrs ago",
    text: "14 hours of smoking and this brisket is PERFECT. Limited quantity today — when it's gone, it's gone.",
    photoEmoji: "🍖✨",
    likes: 89, comments: 19,
  },
];

// ── Reviews Data ───────────────────────────────────────────────
const REVIEWS = {
  1: [
    { user: "Mike T.", rating: 5, text: "Best brisket in Phoenix, hands down. The bark is incredible.", timeAgo: "2 days ago", helpful: 12 },
    { user: "Sarah L.", rating: 5, text: "Pulled pork sandwich is my go-to. Never disappoints.", timeAgo: "5 days ago", helpful: 8 },
    { user: "Chris R.", rating: 4, text: "Great food, line can be long during lunch rush. Worth the wait though.", timeAgo: "1 week ago", helpful: 15 },
  ],
  2: [
    { user: "Jenny K.", rating: 5, text: "The bulgogi tacos changed my life. I'm not being dramatic.", timeAgo: "1 day ago", helpful: 24 },
    { user: "David M.", rating: 5, text: "Perfect fusion. Kimchi quesadilla is insane.", timeAgo: "3 days ago", helpful: 18 },
    { user: "Alex P.", rating: 5, text: "Best food truck in the city. Period.", timeAgo: "4 days ago", helpful: 31 },
  ],
  3: [
    { user: "Emma W.", rating: 5, text: "Feels like being in Paris. The Nutella crêpe is heavenly.", timeAgo: "2 days ago", helpful: 9 },
    { user: "Tom H.", rating: 4, text: "Savory crêpes are underrated here. Try the ham & gruyère.", timeAgo: "6 days ago", helpful: 7 },
  ],
  4: [
    { user: "Lisa F.", rating: 5, text: "90-second pizza that tastes like Naples. Incredible.", timeAgo: "1 day ago", helpful: 14 },
    { user: "Ryan B.", rating: 4, text: "Hot honey pepperoni is addictive. Great for groups.", timeAgo: "3 days ago", helpful: 11 },
  ],
  5: [
    { user: "Maya S.", rating: 5, text: "Even my meat-loving boyfriend loved the Impossible burger.", timeAgo: "4 days ago", helpful: 19 },
  ],
};

// ── Events Data ────────────────────────────────────────────────
const EVENTS = [
  { id: "e1", title: "Friday Food Truck Rally", date: "Fri, Feb 20", time: "5PM - 10PM", location: "Heritage Square", trucks: 8, description: "8 trucks, live music, craft beer garden", featured: true },
  { id: "e2", title: "Taco Throwdown", date: "Sat, Feb 21", time: "12PM - 6PM", location: "Civic Space Park", trucks: 5, description: "5 taco trucks compete for Best Taco crown — you're the judge!", featured: true },
  { id: "e3", title: "Sunday Brunch Market", date: "Sun, Feb 22", time: "9AM - 2PM", location: "Roosevelt Row", trucks: 6, description: "Brunch trucks + coffee + local artisans", featured: false },
  { id: "e4", title: "Vegan Night Market", date: "Wed, Feb 25", time: "6PM - 9PM", location: "Hance Park", trucks: 4, description: "100% plant-based food truck celebration", featured: false },
  { id: "e5", title: "Pizza & Pints Festival", date: "Sat, Feb 28", time: "4PM - 10PM", location: "The Churchill", trucks: 6, description: "Wood-fired pizza trucks paired with local breweries", featured: false },
];

// ── Mood Discovery Data ────────────────────────────────────────
const MOODS = [
  { id: "comfort", label: "Comfort Food", icon: "🫕", color: BRAND.colors.gold },
  { id: "spicy", label: "Something Spicy", icon: "🌶️", color: BRAND.colors.red },
  { id: "quick", label: "Quick Bite", icon: "⚡", color: BRAND.colors.blue },
  { id: "healthy", label: "Healthy", icon: "🥗", color: BRAND.colors.mint },
  { id: "adventurous", label: "Surprise Me", icon: "🎲", color: BRAND.colors.purple },
  { id: "sweet", label: "Sweet Tooth", icon: "🍰", color: BRAND.colors.pink },
  { id: "hearty", label: "Big & Hearty", icon: "🍖", color: BRAND.colors.fireDark },
  { id: "brunch", label: "Brunch Vibes", icon: "☀️", color: BRAND.colors.gold },
];

const CUISINE_FILTERS = ["All", "BBQ", "Tacos", "Pizza", "Vegan", "Fusion", "Breakfast", "Desserts"];

// ── Utility Components ─────────────────────────────────────────
function Toggle({ on, onToggle, size = "default" }) {
  const w = size === "small" ? 38 : 46;
  const h = size === "small" ? 22 : 26;
  const dot = size === "small" ? 16 : 20;
  return (
    <div onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{
      width: w, height: h, borderRadius: h,
      background: on ? BRAND.colors.fire : BRAND.colors.gray200,
      position: "relative", cursor: "pointer", transition: "background 0.25s ease", flexShrink: 0,
    }}>
      <div style={{
        width: dot, height: dot, borderRadius: "50%", background: BRAND.colors.white,
        position: "absolute", top: 3, left: on ? w - dot - 3 : 3,
        transition: "left 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
      }} />
    </div>
  );
}

function Checkbox({ checked, onChange, label }) {
  return (
    <div onClick={(e) => { e.stopPropagation(); onChange(); }} style={{
      display: "flex", alignItems: "center", gap: 10, padding: "10px 0", cursor: "pointer",
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: 7,
        border: checked ? "none" : `2px solid ${BRAND.colors.gray200}`,
        background: checked ? BRAND.colors.fire : BRAND.colors.white,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s ease", flexShrink: 0,
        boxShadow: checked ? `0 2px 8px ${BRAND.colors.fire}33` : "none",
      }}>
        {checked && <span style={{ color: BRAND.colors.white, fontSize: 13, fontWeight: 700 }}>✓</span>}
      </div>
      <span style={{ fontSize: 14, fontWeight: 500, color: BRAND.colors.gray600 }}>{label}</span>
    </div>
  );
}

// Countdown timer display
function CountdownBadge({ minutes }) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "4px 10px", borderRadius: 8,
      background: `${BRAND.colors.red}12`, color: BRAND.colors.red,
      fontSize: 12, fontWeight: 800, fontVariantNumeric: "tabular-nums",
    }}>
      ⏱ {hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`} left
    </span>
  );
}

// ── Shared Styles ──────────────────────────────────────────────
const S = {
  app: {
    fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
    background: BRAND.colors.cream, minHeight: "100vh",
    maxWidth: 480, margin: "0 auto", position: "relative", overflow: "hidden",
  },
  header: {
    background: `linear-gradient(135deg, ${BRAND.colors.charcoal} 0%, ${BRAND.colors.night} 50%, ${BRAND.colors.steel} 100%)`,
    padding: "20px 20px 16px", position: "sticky", top: 0, zIndex: 100,
  },
  logoIcon: {
    width: 36, height: 36, borderRadius: 10,
    background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.gold})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 20, boxShadow: `0 4px 16px ${BRAND.colors.fire}44`,
  },
  iconBtn: (active) => ({
    width: 38, height: 38, borderRadius: 10,
    background: active ? `${BRAND.colors.fire}33` : "rgba(255,255,255,0.08)",
    border: active ? `1px solid ${BRAND.colors.fire}55` : "1px solid rgba(255,255,255,0.1)",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: BRAND.colors.white, fontSize: 18, position: "relative",
  }),
  searchInput: {
    width: "100%", padding: "14px 16px 14px 44px", borderRadius: 14,
    border: "none", background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)", color: BRAND.colors.white,
    fontSize: 15, fontFamily: "'DM Sans', sans-serif",
    outline: "none", boxSizing: "border-box",
  },
  filterChip: (active) => ({
    padding: "8px 18px", borderRadius: 24,
    border: active ? "none" : `1.5px solid ${BRAND.colors.gray200}`,
    background: active ? `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})` : BRAND.colors.white,
    color: active ? BRAND.colors.white : BRAND.colors.gray600,
    fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
    fontFamily: "'DM Sans', sans-serif",
    boxShadow: active ? `0 4px 12px ${BRAND.colors.fire}33` : "0 1px 3px rgba(0,0,0,0.04)",
  }),
  card: {
    background: BRAND.colors.white, borderRadius: 20, overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid ${BRAND.colors.gray200}`,
    marginBottom: 14,
  },
  cardAvatar: (status) => ({
    width: 48, height: 48, borderRadius: 12,
    background: status === "open" ? `linear-gradient(135deg, ${BRAND.colors.fire}15, ${BRAND.colors.gold}15)` : BRAND.colors.gray100,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 24, flexShrink: 0,
  }),
  statusBadge: (open) => ({
    padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700,
    textTransform: "uppercase", letterSpacing: "0.5px",
    background: open ? `${BRAND.colors.mint}18` : `${BRAND.colors.gray400}15`,
    color: open ? BRAND.colors.mint : BRAND.colors.gray400,
  }),
  sectionTitle: {
    fontSize: 18, fontWeight: 800, color: BRAND.colors.charcoal,
    marginBottom: 14, letterSpacing: "-0.3px",
  },
  detailOverlay: (show) => ({
    position: "fixed", inset: 0, background: BRAND.colors.cream,
    zIndex: 200, maxWidth: 480, margin: "0 auto", overflowY: "auto",
    transform: show ? "translateX(0)" : "translateX(100%)",
    transition: "transform 0.35s cubic-bezier(0.32,0.72,0,1)",
  }),
  detailCard: {
    background: BRAND.colors.white, borderRadius: 20, padding: 20,
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: `1px solid ${BRAND.colors.gray200}`,
    marginBottom: 16,
  },
  bottomNav: {
    position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
    width: "100%", maxWidth: 480,
    background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)",
    borderTop: `1px solid ${BRAND.colors.gray200}`,
    display: "flex", padding: "8px 0 24px", zIndex: 150,
  },
  navItem: (active) => ({
    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
    gap: 4, padding: "8px 0", cursor: "pointer", background: "none",
    border: "none", fontFamily: "'DM Sans', sans-serif",
    color: active ? BRAND.colors.fire : BRAND.colors.gray400,
    fontSize: 10, fontWeight: active ? 700 : 500, position: "relative",
  }),
  dashTab: (active) => ({
    flex: 1, padding: 14, textAlign: "center", fontSize: 14, fontWeight: 700,
    color: active ? BRAND.colors.fire : BRAND.colors.gray400,
    cursor: "pointer", background: "none", border: "none",
    borderBottom: `3px solid ${active ? BRAND.colors.fire : "transparent"}`,
    fontFamily: "'DM Sans', sans-serif",
  }),
  actionBtn: (primary) => ({
    padding: "12px 8px", borderRadius: 14,
    border: primary ? "none" : `1.5px solid ${BRAND.colors.gray200}`,
    background: primary ? `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})` : BRAND.colors.white,
    color: primary ? BRAND.colors.white : BRAND.colors.charcoal,
    fontSize: 12, fontWeight: 700, cursor: "pointer",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
    fontFamily: "'DM Sans', sans-serif",
    boxShadow: primary ? `0 4px 16px ${BRAND.colors.fire}33` : "none",
  }),
};

// ═══════════════════════════════════════════════════════════════
// MAP COMPONENT
// ═══════════════════════════════════════════════════════════════
function TruckMap({ trucks, selectedTruck, onSelectTruck }) {
  const pins = [{ x: 35, y: 30 }, { x: 22, y: 55 }, { x: 65, y: 25 }, { x: 72, y: 60 }, { x: 15, y: 75 }];
  const [pulse, setPulse] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      height: 220, margin: "0 20px 16px", borderRadius: 20, overflow: "hidden",
      position: "relative", background: `linear-gradient(135deg, ${BRAND.colors.night}18, ${BRAND.colors.steel}12)`,
      border: `1px solid ${BRAND.colors.gray200}`,
    }}>
      <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        {[["40%","-5%","110%",0],["65%","10%","80%",-15],["20%","30%","60%",75],["10%","60%","70%",20]].map(([t,l,w,a],i) => (
          <div key={i} style={{ position:"absolute",top:t,left:l,width:w,height:3,background:"rgba(0,0,0,0.07)",borderRadius:2,transform:`rotate(${a}deg)` }}/>
        ))}
        {/* User dot with pulse */}
        <div style={{
          position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
          width: 16, height: 16, borderRadius: "50%", background: "#4285F4",
          border: "3px solid white",
          boxShadow: `0 0 0 ${pulse ? 12 : 8}px rgba(66,133,244,${pulse ? 0.15 : 0.25}), 0 2px 8px rgba(0,0,0,0.2)`,
          zIndex: 5, transition: "box-shadow 2s ease",
        }} />
        {/* Truck pins */}
        {trucks.map((truck, i) => {
          const pos = pins[i % pins.length];
          const isActive = selectedTruck?.id === truck.id;
          const isOpen = truck.status === "open";
          return (
            <div key={truck.id} onClick={() => onSelectTruck(truck)} style={{
              position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`,
              transform: `translate(-50%,-100%) scale(${isActive ? 1.3 : 1})`,
              fontSize: 28, cursor: "pointer",
              filter: isActive ? `drop-shadow(0 4px 12px ${BRAND.colors.fire}88)` : "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
              transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
              zIndex: isActive ? 10 : 1, opacity: isOpen ? 1 : 0.4,
            }}>
              {truck.image}
              {isOpen && (
                <div style={{
                  position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)",
                  width: 8, height: 8, borderRadius: "50%",
                  background: BRAND.colors.mint,
                  boxShadow: `0 0 ${pulse ? 8 : 4}px ${BRAND.colors.mint}`,
                  transition: "box-shadow 2s ease",
                }} />
              )}
            </div>
          );
        })}
        <div style={{
          position: "absolute", bottom: 12, left: 12,
          background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)",
          padding: "6px 12px", borderRadius: 10, fontSize: 12, fontWeight: 600,
          color: BRAND.colors.charcoal, display: "flex", alignItems: "center", gap: 6,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        }}>
          <span style={{ color: "#4285F4" }}>📍</span> {trucks.filter(t => t.status === "open").length} trucks live nearby
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DAILY SCOUT PICK — Personalized recommendation
// ═══════════════════════════════════════════════════════════════
function DailyScoutPick({ truck, onOpen }) {
  if (!truck) return null;
  return (
    <div onClick={() => onOpen(truck)} style={{
      margin: "0 20px 16px", borderRadius: 20, overflow: "hidden", cursor: "pointer",
      background: `linear-gradient(135deg, ${BRAND.colors.charcoal}, ${BRAND.colors.night})`,
      boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
    }}>
      <div style={{ padding: "18px 20px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "4px 12px", borderRadius: 8,
          background: `${BRAND.colors.gold}20`, color: BRAND.colors.gold,
          fontSize: 11, fontWeight: 800, letterSpacing: "0.5px",
          textTransform: "uppercase", marginBottom: 12,
        }}>
          ⭐ Today's Scout Pick — Just for You
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: `linear-gradient(135deg, ${BRAND.colors.fire}25, ${BRAND.colors.gold}25)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30,
          }}>{truck.image}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: BRAND.colors.white, marginBottom: 3 }}>{truck.name}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{truck.cuisine} · {truck.distance} · {truck.priceRange}</div>
          </div>
          <div style={{
            padding: "6px 12px", borderRadius: 10,
            background: `${BRAND.colors.mint}20`, color: BRAND.colors.mint,
            fontSize: 13, fontWeight: 800,
          }}>★ {truck.rating}</div>
        </div>
        <div style={{
          marginTop: 14, padding: "12px 16px", borderRadius: 14,
          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
          fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.6,
        }}>
          💡 You love BBQ but haven't tried this spot yet. {truck.reviews}+ people rated it ★{truck.rating} — and they're only {truck.distance} away right now.
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MOOD DISCOVERY — "What are you craving?"
// ═══════════════════════════════════════════════════════════════
function MoodDiscovery({ onSelectMood, activeMood }) {
  return (
    <div style={{ padding: "4px 20px 8px" }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.charcoal, marginBottom: 10 }}>
        What are you craving?
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8,
      }}>
        {MOODS.map((mood) => {
          const active = activeMood === mood.id;
          return (
            <div key={mood.id} onClick={() => onSelectMood(active ? null : mood.id)} style={{
              padding: "12px 4px", borderRadius: 14, textAlign: "center", cursor: "pointer",
              background: active ? `${mood.color}12` : BRAND.colors.white,
              border: active ? `2px solid ${mood.color}40` : `1.5px solid ${BRAND.colors.gray200}`,
              transition: "all 0.2s ease",
              boxShadow: active ? `0 4px 12px ${mood.color}20` : "0 1px 3px rgba(0,0,0,0.03)",
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{mood.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: active ? mood.color : BRAND.colors.gray600, lineHeight: 1.3 }}>
                {mood.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LOYALTY / REWARDS SECTION
// ═══════════════════════════════════════════════════════════════
function LoyaltyBanner({ points, level, onTap }) {
  const nextLevel = level === "Explorer" ? 500 : level === "Foodie" ? 1200 : 2500;
  const progress = Math.min((points / nextLevel) * 100, 100);
  return (
    <div onClick={onTap} style={{
      margin: "0 20px 16px", padding: "16px 18px", borderRadius: 18, cursor: "pointer",
      background: `linear-gradient(135deg, ${BRAND.colors.gold}15, ${BRAND.colors.fire}08)`,
      border: `1.5px solid ${BRAND.colors.gold}25`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>🏆</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.colors.charcoal }}>{points} Scout Points</div>
            <div style={{ fontSize: 11, color: BRAND.colors.gray400 }}>{level} · {nextLevel - points} pts to next level</div>
          </div>
        </div>
        <span style={{ fontSize: 13, color: BRAND.colors.fire, fontWeight: 700 }}>View →</span>
      </div>
      <div style={{
        height: 6, borderRadius: 3, background: BRAND.colors.gray200, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", borderRadius: 3, width: `${progress}%`,
          background: `linear-gradient(90deg, ${BRAND.colors.gold}, ${BRAND.colors.fire})`,
          transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// TRUCK CARD
// ═══════════════════════════════════════════════════════════════
function TruckCard({ truck, onClick, followedIds }) {
  const isOpen = truck.status === "open";
  const isFollowed = followedIds?.has(truck.id);
  return (
    <div style={{ ...S.card, margin: "0 20px 14px", cursor: "pointer" }} onClick={onClick}>
      <div style={{ padding: "16px 18px" }}>
        <div style={{ display: "flex", alignItems: "flex-start" }}>
          <div style={{ ...S.cardAvatar(truck.status), width: 52, height: 52, fontSize: 28, borderRadius: 14 }}>{truck.image}</div>
          <div style={{ flex: 1, marginLeft: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: BRAND.colors.charcoal }}>{truck.name}</span>
              {isFollowed && <span style={{ fontSize: 10, color: BRAND.colors.fire }}>❤️</span>}
            </div>
            <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginTop: 1 }}>{truck.cuisine}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            <div style={S.statusBadge(isOpen)}>{isOpen ? "● Open" : "Closed"}</div>
            {truck.avgWait && isOpen && (
              <span style={{ fontSize: 11, color: BRAND.colors.gray400 }}>~{truck.avgWait}</span>
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: BRAND.colors.gray600 }}>
            <span style={{ color: BRAND.colors.gold, fontWeight: 700 }}>★ {truck.rating}</span> ({truck.reviews})
          </span>
          <span style={{ fontSize: 13, color: BRAND.colors.gray600 }}>📍 {truck.distance}</span>
          <span style={{ fontSize: 13, color: BRAND.colors.gray600 }}>{truck.priceRange}</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
          {truck.tags.slice(0, 4).map((tag) => (
            <span key={tag} style={{
              padding: "4px 10px", borderRadius: 8, background: BRAND.colors.gray100,
              fontSize: 11, fontWeight: 600, color: BRAND.colors.gray600,
            }}>{tag}</span>
          ))}
        </div>
      </div>
      {truck.specials.length > 0 && (
        <div style={{
          background: `linear-gradient(135deg, ${BRAND.colors.fire}08, ${BRAND.colors.gold}10)`,
          borderTop: `1px solid ${BRAND.colors.fire}12`,
          padding: "10px 18px", fontSize: 13, fontWeight: 600, color: BRAND.colors.fireDark,
          display: "flex", alignItems: "center", gap: 8,
        }}>🏷️ {truck.specials[0].title}</div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LIVE FEED
// ═══════════════════════════════════════════════════════════════
function LiveFeedView({ posts, onOpenTruck }) {
  const [likedPosts, setLikedPosts] = useState(new Set());
  const toggleLike = (id) => {
    setLikedPosts(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ padding: "16px 0 12px" }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal, letterSpacing: "-0.5px" }}>Live Feed</div>
        <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginTop: 2 }}>What's happening right now at trucks near you</div>
      </div>

      {posts.map((post) => {
        const liked = likedPosts.has(post.id);
        const isFlash = post.type === "flash_deal";
        return (
          <div key={post.id} style={{
            ...S.card,
            border: isFlash ? `2px solid ${BRAND.colors.fire}20` : S.card.border,
          }}>
            {/* Flash deal urgency banner */}
            {isFlash && (
              <div style={{
                background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})`,
                padding: "8px 18px", display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: BRAND.colors.white, letterSpacing: "0.5px" }}>⚡ FLASH DEAL</span>
                <CountdownBadge minutes={post.expiresIn} />
              </div>
            )}

            <div style={{ padding: "16px 18px" }}>
              {/* Truck header */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}
                onClick={() => onOpenTruck(FOOD_TRUCKS.find(t => t.id === post.truckId))}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: `linear-gradient(135deg, ${BRAND.colors.fire}15, ${BRAND.colors.gold}15)`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  cursor: "pointer",
                }}>{post.truckImage}</div>
                <div style={{ flex: 1, cursor: "pointer" }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.colors.charcoal }}>{post.truckName}</div>
                  <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{post.timeAgo}</div>
                </div>
                {post.type === "location" && (
                  <div style={{
                    padding: "4px 10px", borderRadius: 8,
                    background: `${BRAND.colors.blue}12`, color: BRAND.colors.blue,
                    fontSize: 11, fontWeight: 700,
                  }}>📍 New Spot</div>
                )}
              </div>

              {/* Post content */}
              <div style={{ fontSize: 15, fontWeight: 500, color: BRAND.colors.charcoal, lineHeight: 1.6, marginBottom: 12 }}>
                {post.text}
              </div>

              {/* Photo placeholder */}
              {post.type === "photo" && (
                <div style={{
                  height: 180, borderRadius: 16, marginBottom: 12,
                  background: `linear-gradient(135deg, ${BRAND.colors.charcoal}08, ${BRAND.colors.night}06)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 56, border: `1px solid ${BRAND.colors.gray200}`,
                }}>
                  {post.photoEmoji}
                </div>
              )}

              {/* Location info */}
              {post.location && (
                <div style={{
                  padding: "10px 14px", borderRadius: 12, marginBottom: 12,
                  background: `${BRAND.colors.blue}06`, border: `1px solid ${BRAND.colors.blue}12`,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ fontSize: 16 }}>📍</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: BRAND.colors.charcoal }}>{post.location}</span>
                  <span style={{
                    marginLeft: "auto", fontSize: 12, fontWeight: 700, color: BRAND.colors.blue, cursor: "pointer",
                  }}>Directions →</span>
                </div>
              )}

              {/* Flash deal code */}
              {post.dealCode && (
                <div style={{
                  padding: "12px 16px", borderRadius: 14, marginBottom: 12,
                  background: `${BRAND.colors.fire}06`, border: `1.5px dashed ${BRAND.colors.fire}30`,
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <div>
                    <div style={{ fontSize: 11, color: BRAND.colors.gray400, fontWeight: 600, marginBottom: 2 }}>USE CODE</div>
                    <div style={{ fontSize: 18, fontWeight: 900, color: BRAND.colors.fire, letterSpacing: "2px" }}>{post.dealCode}</div>
                  </div>
                  {post.remaining && (
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.red }}>{post.remaining}</div>
                      <div style={{ fontSize: 11, color: BRAND.colors.gray400 }}>remaining</div>
                    </div>
                  )}
                </div>
              )}

              {/* Engagement bar */}
              <div style={{ display: "flex", alignItems: "center", gap: 20, paddingTop: 4 }}>
                <div onClick={(e) => { e.stopPropagation(); toggleLike(post.id); }} style={{
                  display: "flex", alignItems: "center", gap: 6, cursor: "pointer",
                  color: liked ? BRAND.colors.red : BRAND.colors.gray400,
                  fontSize: 13, fontWeight: 600, transition: "color 0.2s",
                }}>
                  {liked ? "❤️" : "🤍"} {post.likes + (liked ? 1 : 0)}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: BRAND.colors.gray400, fontSize: 13, fontWeight: 600 }}>
                  💬 {post.comments}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: BRAND.colors.gray400, fontSize: 13, fontWeight: 600, cursor: "pointer", marginLeft: "auto" }}>
                  ↗️ Share
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// REWARDS VIEW
// ═══════════════════════════════════════════════════════════════
function RewardsView({ points, level }) {
  const nextLevel = level === "Explorer" ? 500 : level === "Foodie" ? 1200 : 2500;
  const progress = Math.min((points / nextLevel) * 100, 100);

  const levels = [
    { name: "Explorer", min: 0, icon: "🔍", perks: "Basic member" },
    { name: "Foodie", min: 500, icon: "🍽️", perks: "2x points weekdays, early deal access" },
    { name: "VIP Scout", min: 1200, icon: "⭐", perks: "Priority alerts, exclusive events, 3x points" },
    { name: "Legend", min: 2500, icon: "👑", perks: "Free monthly item, VIP truck events, custom badge" },
  ];

  const challenges = [
    { title: "Try 3 New Trucks", desc: "Visit 3 trucks you've never been to", progress: "1/3", reward: "+150 pts", icon: "🗺️" },
    { title: "Weekday Warrior", desc: "Visit a truck Mon-Thu", progress: "0/1", reward: "+50 pts", icon: "💪" },
    { title: "Social Scout", desc: "Share a truck with a friend", progress: "0/1", reward: "+75 pts", icon: "👫" },
    { title: "Review Crew", desc: "Leave 2 reviews this week", progress: "1/2", reward: "+100 pts", icon: "✍️" },
  ];

  const rewards = [
    { name: "Free Side Item", cost: 200, icon: "🍟", available: points >= 200 },
    { name: "Skip the Line Pass", cost: 350, icon: "⚡", available: points >= 350 },
    { name: "Free Drink", cost: 150, icon: "🥤", available: points >= 150 },
    { name: "10% Off Any Order", cost: 300, icon: "🏷️", available: points >= 300 },
    { name: "Free Entree", cost: 800, icon: "🍔", available: points >= 800 },
    { name: "VIP Event Access", cost: 500, icon: "🎟️", available: points >= 500 },
  ];

  return (
    <div style={{ padding: "0 20px 100px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", padding: "24px 0 20px" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🏆</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: BRAND.colors.charcoal }}>{points} Points</div>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "6px 16px", borderRadius: 20, marginTop: 8,
          background: `${BRAND.colors.gold}15`, color: BRAND.colors.fireDark,
          fontSize: 14, fontWeight: 700,
        }}>{levels.find(l => l.name === level)?.icon} {level}</div>
        <div style={{
          margin: "16px auto 0", maxWidth: 280, height: 8, borderRadius: 4,
          background: BRAND.colors.gray200, overflow: "hidden",
        }}>
          <div style={{
            height: "100%", borderRadius: 4, width: `${progress}%`,
            background: `linear-gradient(90deg, ${BRAND.colors.gold}, ${BRAND.colors.fire})`,
          }} />
        </div>
        <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: 8 }}>
          {nextLevel - points} points to {levels[levels.findIndex(l => l.name === level) + 1]?.name || "max"}
        </div>
      </div>

      {/* Weekly Challenges */}
      <div style={S.detailCard}>
        <div style={S.sectionTitle}>🎯 Weekly Challenges</div>
        <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: -8, marginBottom: 14 }}>Resets every Monday</div>
        {challenges.map((c, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
            borderBottom: i < challenges.length - 1 ? `1px solid ${BRAND.colors.gray100}` : "none",
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12, background: BRAND.colors.gray100,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0,
            }}>{c.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.charcoal }}>{c.title}</div>
              <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: 1 }}>{c.desc}</div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.colors.fire }}>{c.reward}</div>
              <div style={{ fontSize: 11, color: BRAND.colors.gray400 }}>{c.progress}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Redeem Rewards */}
      <div style={S.detailCard}>
        <div style={S.sectionTitle}>🎁 Redeem Rewards</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {rewards.map((r, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 16, textAlign: "center",
              background: r.available ? `${BRAND.colors.fire}06` : BRAND.colors.gray100,
              border: r.available ? `1.5px solid ${BRAND.colors.fire}20` : `1px solid ${BRAND.colors.gray200}`,
              opacity: r.available ? 1 : 0.5,
              cursor: r.available ? "pointer" : "default",
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{r.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.colors.charcoal, marginBottom: 4 }}>{r.name}</div>
              <div style={{
                display: "inline-block", padding: "3px 10px", borderRadius: 8,
                background: r.available ? BRAND.colors.fire : BRAND.colors.gray400,
                color: BRAND.colors.white, fontSize: 12, fontWeight: 700,
              }}>{r.cost} pts</div>
            </div>
          ))}
        </div>
      </div>

      {/* Levels */}
      <div style={S.detailCard}>
        <div style={S.sectionTitle}>📈 Scout Levels</div>
        {levels.map((l, i) => {
          const isCurrent = l.name === level;
          const isLocked = l.min > points;
          return (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
              borderBottom: i < levels.length - 1 ? `1px solid ${BRAND.colors.gray100}` : "none",
              opacity: isLocked ? 0.4 : 1,
            }}>
              <span style={{ fontSize: 28 }}>{l.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.charcoal }}>{l.name}</span>
                  {isCurrent && <span style={{
                    padding: "2px 8px", borderRadius: 6, background: `${BRAND.colors.mint}18`,
                    color: BRAND.colors.mint, fontSize: 10, fontWeight: 700,
                  }}>CURRENT</span>}
                </div>
                <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: 2 }}>{l.perks}</div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.colors.gray400 }}>{l.min}+ pts</div>
            </div>
          );
        })}
      </div>

      {/* How to Earn */}
      <div style={S.detailCard}>
        <div style={S.sectionTitle}>💡 How to Earn Points</div>
        {[
          ["📶 Connect to WiFi", "+25 pts per truck"],
          ["⭐ Leave a Review", "+50 pts"],
          ["🆕 Try a New Truck", "+75 pts (first visit)"],
          ["👫 Refer a Friend", "+100 pts"],
          ["📸 Post a Photo", "+30 pts"],
          ["🏷️ Redeem a Deal", "+15 pts"],
        ].map(([action, pts], i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", padding: "10px 0",
            borderBottom: i < 5 ? `1px solid ${BRAND.colors.gray100}` : "none",
          }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: BRAND.colors.gray600 }}>{action}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: BRAND.colors.fire }}>{pts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// EVENTS VIEW
// ═══════════════════════════════════════════════════════════════
function EventsView() {
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ padding: "16px 0 12px" }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal }}>Events & Schedules</div>
        <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginTop: 2 }}>Food truck rallies, markets & special events</div>
      </div>

      {EVENTS.map((event) => (
        <div key={event.id} style={{
          ...S.card,
          border: event.featured ? `2px solid ${BRAND.colors.gold}30` : S.card.border,
        }}>
          {event.featured && (
            <div style={{
              background: `linear-gradient(135deg, ${BRAND.colors.gold}15, ${BRAND.colors.fire}08)`,
              padding: "6px 18px", fontSize: 11, fontWeight: 800,
              color: BRAND.colors.fireDark, letterSpacing: "0.5px", textTransform: "uppercase",
            }}>⭐ Featured Event</div>
          )}
          <div style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: BRAND.colors.charcoal, marginBottom: 6 }}>{event.title}</div>
            <div style={{ fontSize: 13, color: BRAND.colors.gray600, lineHeight: 1.6, marginBottom: 12 }}>{event.description}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {[
                ["📅", event.date],
                ["🕐", event.time],
                ["📍", event.location],
                ["🚚", `${event.trucks} trucks`],
              ].map(([icon, text], i) => (
                <span key={i} style={{
                  padding: "5px 12px", borderRadius: 8, background: BRAND.colors.gray100,
                  fontSize: 12, fontWeight: 600, color: BRAND.colors.gray600,
                  display: "flex", alignItems: "center", gap: 4,
                }}>{icon} {text}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{
                flex: 1, padding: 12, borderRadius: 12, border: "none",
                background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})`,
                color: BRAND.colors.white, fontSize: 13, fontWeight: 700,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>🔔 Remind Me</button>
              <button style={{
                padding: "12px 18px", borderRadius: 12, border: `1.5px solid ${BRAND.colors.gray200}`,
                background: BRAND.colors.white, color: BRAND.colors.charcoal,
                fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>↗️ Share</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// TRUCK DETAIL VIEW (Enhanced with Reviews)
// ═══════════════════════════════════════════════════════════════
function TruckDetail({ truck, show, onClose, isFollowed, onToggleFollow }) {
  const [detailTab, setDetailTab] = useState("menu");
  if (!truck) return null;
  const truckReviews = REVIEWS[truck.id] || [];

  return (
    <div style={S.detailOverlay(show)}>
      <div style={{
        height: 200, position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 80, background: `linear-gradient(135deg, ${BRAND.colors.charcoal}, ${BRAND.colors.night}, ${BRAND.colors.steel})`,
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 16, left: 16, width: 40, height: 40, borderRadius: 12,
          background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", border: "none",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", fontSize: 20, zIndex: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}>←</button>
        <span style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}>{truck.image}</span>
      </div>
      <div style={{ padding: "0 20px 100px", marginTop: -30, position: "relative" }}>
        {/* Info Card */}
        <div style={S.detailCard}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: BRAND.colors.charcoal, letterSpacing: "-0.5px", marginBottom: 4 }}>{truck.name}</div>
              <div style={{ fontSize: 14, color: BRAND.colors.gray400, fontWeight: 500 }}>{truck.cuisine} · {truck.priceRange}</div>
            </div>
            <div style={S.statusBadge(truck.status === "open")}>{truck.status === "open" ? "● Open" : "Closed"}</div>
          </div>
          <p style={{ fontSize: 14, color: BRAND.colors.gray600, lineHeight: 1.6, margin: "12px 0 0" }}>{truck.description}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
            <span style={{ fontSize: 13, color: BRAND.colors.gray600 }}>
              <span style={{ color: BRAND.colors.gold, fontWeight: 700 }}>★ {truck.rating}</span> ({truck.reviews})
            </span>
            <span style={{ fontSize: 13, color: BRAND.colors.gray600 }}>📍 {truck.distance}</span>
            <span style={{ fontSize: 13, color: BRAND.colors.gray600 }}>⏱ ~{truck.avgWait}</span>
          </div>

          <button onClick={() => onToggleFollow(truck.id)} style={{
            width: "100%", marginTop: 16, padding: 14, borderRadius: 14,
            border: isFollowed ? `2px solid ${BRAND.colors.fire}` : "none",
            background: isFollowed ? BRAND.colors.white : `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})`,
            color: isFollowed ? BRAND.colors.fire : BRAND.colors.white,
            fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            boxShadow: isFollowed ? "none" : `0 4px 16px ${BRAND.colors.fire}33`,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            {isFollowed ? "❤️ Following" : "🤍 Follow This Truck"}
          </button>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 12 }}>
            <button style={S.actionBtn(true)}><span style={{ fontSize: 20 }}>🗺️</span>Directions</button>
            <button style={S.actionBtn(false)}><span style={{ fontSize: 20 }}>📞</span>Call</button>
            <button style={S.actionBtn(false)}><span style={{ fontSize: 20 }}>📶</span>Join WiFi</button>
          </div>
        </div>

        {/* Content Tabs */}
        <div style={{ display: "flex", borderBottom: `2px solid ${BRAND.colors.gray200}`, marginBottom: 16 }}>
          {[["menu","📋 Menu"],["specials","🔥 Deals"],["reviews","⭐ Reviews"],["info","ℹ️ Info"]].map(([key,label]) => (
            <button key={key} style={{
              ...S.dashTab(detailTab === key), fontSize: 12, padding: 10,
            }} onClick={() => setDetailTab(key)}>{label}</button>
          ))}
        </div>

        {detailTab === "menu" && (
          <div style={S.detailCard}>
            {truck.menu.map((item, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "14px 0",
                borderBottom: i < truck.menu.length - 1 ? `1px solid ${BRAND.colors.gray100}` : "none",
              }}>
                <div>
                  <span style={{ fontSize: 15, fontWeight: 600, color: BRAND.colors.charcoal }}>{item.name}</span>
                  {item.popular && <span style={{
                    display: "inline-flex", padding: "2px 8px", borderRadius: 6, marginLeft: 8,
                    background: `${BRAND.colors.gold}18`, color: BRAND.colors.fireDark,
                    fontSize: 11, fontWeight: 700,
                  }}>🔥 Popular</span>}
                </div>
                <span style={{ fontSize: 15, fontWeight: 700, color: BRAND.colors.fire }}>${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}

        {detailTab === "specials" && (
          <div style={S.detailCard}>
            {truck.specials.length > 0 ? truck.specials.map((s, i) => (
              <div key={i} style={{
                background: `linear-gradient(135deg, ${BRAND.colors.fire}06, ${BRAND.colors.gold}10)`,
                border: `1.5px solid ${BRAND.colors.fire}15`, borderRadius: 16,
                padding: "14px 16px", marginBottom: 10,
              }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: BRAND.colors.charcoal, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: BRAND.colors.gray600, lineHeight: 1.5 }}>{s.desc}</div>
                <span style={{
                  display: "inline-block", marginTop: 8, padding: "4px 12px", borderRadius: 8,
                  background: BRAND.colors.fire, color: BRAND.colors.white,
                  fontSize: 12, fontWeight: 700, letterSpacing: "1px",
                }}>CODE: {s.code}</span>
              </div>
            )) : (
              <div style={{ textAlign: "center", padding: 20, color: BRAND.colors.gray400 }}>No active deals right now</div>
            )}
          </div>
        )}

        {detailTab === "reviews" && (
          <div style={S.detailCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: BRAND.colors.charcoal }}>
                  {truck.rating} <span style={{ fontSize: 16, color: BRAND.colors.gold }}>★</span>
                </div>
                <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{truck.reviews} reviews · {truck.customerPhotos} photos</div>
              </div>
              <button style={{
                padding: "10px 18px", borderRadius: 12, border: "none",
                background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})`,
                color: BRAND.colors.white, fontSize: 13, fontWeight: 700,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>✍️ Write Review</button>
            </div>
            {truckReviews.map((review, i) => (
              <div key={i} style={{
                padding: "14px 0",
                borderTop: `1px solid ${BRAND.colors.gray100}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 10, background: BRAND.colors.gray100,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 700, color: BRAND.colors.gray600,
                    }}>{review.user[0]}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.colors.charcoal }}>{review.user}</div>
                      <div style={{ fontSize: 11, color: BRAND.colors.gray400 }}>{review.timeAgo}</div>
                    </div>
                  </div>
                  <div style={{ color: BRAND.colors.gold, fontSize: 13, fontWeight: 700 }}>
                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                  </div>
                </div>
                <div style={{ fontSize: 14, color: BRAND.colors.gray600, lineHeight: 1.6 }}>{review.text}</div>
                <div style={{
                  display: "flex", alignItems: "center", gap: 6, marginTop: 8,
                  fontSize: 12, color: BRAND.colors.gray400, cursor: "pointer",
                }}>
                  👍 Helpful ({review.helpful})
                </div>
              </div>
            ))}
          </div>
        )}

        {detailTab === "info" && (
          <div style={S.detailCard}>
            {[
              ["🕐", "Hours", truck.hours],
              ["📞", "Phone", truck.phone],
              ["📶", "WiFi Network", `${truck.name.replace(/[^a-zA-Z]/g, "")} — Free Guest WiFi`],
              ["👥", "Nearby Now", `${truck.wifiConnected} people connected`],
              ["⏱", "Avg Wait", truck.avgWait],
            ].map(([icon, label, value], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.colors.charcoal }}>{label}</div>
                  <div style={{ fontSize: 13, color: BRAND.colors.gray400 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MY TRUCKS VIEW
// ═══════════════════════════════════════════════════════════════
function MyTrucksView({ followedTrucks, preferences, onUpdatePreference, onUnfollow, onOpenDetail }) {
  const [expandedId, setExpandedId] = useState(null);
  const [tab, setTab] = useState("trucks");
  const notifOnCount = followedTrucks.filter(t => preferences[t.id]?.notificationsOn).length;

  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ textAlign: "center", padding: "24px 0 20px" }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20, margin: "0 auto 14px",
          background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.gold})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 34, boxShadow: `0 6px 24px ${BRAND.colors.fire}33`,
        }}>👤</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal }}>My GrubScout</div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16 }}>
          {[
            { v: followedTrucks.length, l: "Following", i: "❤️" },
            { v: notifOnCount, l: "Notifs On", i: "🔔" },
            { v: followedTrucks.filter(t => t.specials.length).length, l: "Active Deals", i: "🏷️" },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: "14px 8px", borderRadius: 16,
              background: BRAND.colors.white, border: `1px solid ${BRAND.colors.gray200}`,
            }}>
              <div style={{ fontSize: 10, marginBottom: 4 }}>{s.i}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal }}>{s.v}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: BRAND.colors.gray400 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", borderBottom: `2px solid ${BRAND.colors.gray200}`, marginBottom: 16 }}>
        {[["trucks","My Trucks"],["settings","Preferences"]].map(([k,l]) => (
          <button key={k} style={S.dashTab(tab === k)} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "trucks" && (
        <>
          {followedTrucks.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 20px" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.colors.charcoal }}>No trucks followed yet</div>
              <div style={{ fontSize: 14, color: BRAND.colors.gray400, marginTop: 8 }}>Visit a truck or tap Follow to get started.</div>
            </div>
          ) : (
            <>
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 18px", marginBottom: 16, borderRadius: 16,
                background: BRAND.colors.white, border: `1px solid ${BRAND.colors.gray200}`,
              }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.charcoal }}>All Notifications</div>
                  <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{notifOnCount}/{followedTrucks.length} active</div>
                </div>
                <Toggle
                  on={notifOnCount === followedTrucks.length}
                  onToggle={() => { const allOn = notifOnCount === followedTrucks.length; followedTrucks.forEach(t => onUpdatePreference(t.id, "notificationsOn", !allOn)); }}
                />
              </div>

              {followedTrucks.map((truck) => {
                const pref = preferences[truck.id] || {};
                const isExp = expandedId === truck.id;
                return (
                  <div key={truck.id} style={{ ...S.card }}>
                    <div onClick={() => setExpandedId(isExp ? null : truck.id)} style={{
                      display: "flex", alignItems: "center", padding: "16px 18px", cursor: "pointer",
                    }}>
                      <div style={S.cardAvatar(truck.status)}>{truck.image}</div>
                      <div style={{ flex: 1, marginLeft: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{ fontSize: 15, fontWeight: 800, color: BRAND.colors.charcoal }}>{truck.name}</span>
                          {truck.status === "open" && <span style={{ width: 7, height: 7, borderRadius: "50%", background: BRAND.colors.mint }} />}
                        </div>
                        <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{truck.cuisine}</div>
                      </div>
                      <Toggle on={pref.notificationsOn} onToggle={() => onUpdatePreference(truck.id, "notificationsOn", !pref.notificationsOn)} size="small" />
                      <span style={{ marginLeft: 10, fontSize: 16, color: BRAND.colors.gray400, transform: isExp ? "rotate(180deg)" : "none", transition: "transform 0.3s" }}>▾</span>
                    </div>
                    {isExp && (
                      <div style={{ borderTop: `1px solid ${BRAND.colors.gray100}`, padding: "4px 18px 18px" }}>
                        <div style={{ padding: "12px 0 8px", fontSize: 12, fontWeight: 700, color: BRAND.colors.gray400, textTransform: "uppercase", letterSpacing: "1px" }}>Notifications</div>
                        <Checkbox checked={pref.dealsAndCoupons !== false} onChange={() => onUpdatePreference(truck.id, "dealsAndCoupons", pref.dealsAndCoupons === false)} label="Deals & coupons" />
                        <Checkbox checked={pref.nearbyAlerts !== false} onChange={() => onUpdatePreference(truck.id, "nearbyAlerts", pref.nearbyAlerts === false)} label="Alert when nearby" />
                        <Checkbox checked={pref.menuUpdates || false} onChange={() => onUpdatePreference(truck.id, "menuUpdates", !pref.menuUpdates)} label="Menu changes" />
                        <Checkbox checked={pref.announcements || false} onChange={() => onUpdatePreference(truck.id, "announcements", !pref.announcements)} label="General announcements" />
                        {pref.nearbyAlerts !== false && (
                          <div style={{ margin: "8px 0 12px", padding: "14px 16px", borderRadius: 14, background: BRAND.colors.gray100 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.colors.charcoal, marginBottom: 10 }}>📍 Notify within:</div>
                            <div style={{ display: "flex", gap: 8 }}>
                              {["0.5 mi","1 mi","2 mi","5 mi"].map(d => (
                                <button key={d} onClick={(e) => { e.stopPropagation(); onUpdatePreference(truck.id, "nearbyDistance", d); }} style={{
                                  flex: 1, padding: "8px 4px", borderRadius: 10, fontSize: 12, fontWeight: 700,
                                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                                  border: (pref.nearbyDistance || "1 mi") === d ? "none" : `1.5px solid ${BRAND.colors.gray200}`,
                                  background: (pref.nearbyDistance || "1 mi") === d ? `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})` : BRAND.colors.white,
                                  color: (pref.nearbyDistance || "1 mi") === d ? BRAND.colors.white : BRAND.colors.gray600,
                                }}>{d}</button>
                              ))}
                            </div>
                          </div>
                        )}
                        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                          <button onClick={() => onOpenDetail(truck)} style={{
                            flex: 1, padding: 12, borderRadius: 12, border: `1.5px solid ${BRAND.colors.gray200}`,
                            background: BRAND.colors.white, fontSize: 13, fontWeight: 700,
                            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                          }}>📋 View</button>
                          <button onClick={() => onUnfollow(truck.id)} style={{
                            padding: "12px 16px", borderRadius: 12, border: `1.5px solid ${BRAND.colors.red}20`,
                            background: `${BRAND.colors.red}08`, color: BRAND.colors.red,
                            fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                          }}>Unfollow</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </>
      )}

      {tab === "settings" && (
        <>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>📱 Notification Channels</div>
            {[
              ["🔔","Push Notifications","Phone alerts",true],
              ["💬","SMS Messages","Texts from trucks",true],
              ["📧","Email Digest","Weekly deals roundup",false],
            ].map(([icon,label,desc,on],i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 0", borderTop: i ? `1px solid ${BRAND.colors.gray100}` : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 22 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.charcoal }}>{label}</div>
                    <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{desc}</div>
                  </div>
                </div>
                <Toggle on={on} onToggle={() => {}} />
              </div>
            ))}
          </div>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>🌙 Quiet Hours</div>
            <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginBottom: 14 }}>No texts during these hours.</div>
            <div style={{ display: "flex", gap: 12 }}>
              {[["From","10:00 PM"],["Until","7:00 AM"]].map(([l,t],i) => (
                <div key={i} style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: BRAND.colors.gray400, marginBottom: 6 }}>{l}</div>
                  <div style={{ padding: "12px 14px", borderRadius: 12, background: BRAND.colors.gray100, fontSize: 16, fontWeight: 700, color: BRAND.colors.charcoal, textAlign: "center" }}>{t}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>📲 Phone Number</div>
            <div style={{ padding: 14, borderRadius: 12, background: BRAND.colors.gray100, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: BRAND.colors.charcoal }}>(602) 555-●●●●</span>
              <button style={{ padding: "8px 16px", borderRadius: 10, border: `1.5px solid ${BRAND.colors.gray200}`, background: BRAND.colors.white, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Change</button>
            </div>
            <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: 10, lineHeight: 1.5 }}>
              Reply STOP to any text to unsubscribe from that truck.
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// BUSINESS DASHBOARD
// ═══════════════════════════════════════════════════════════════
function BusinessDashboard() {
  const [tab, setTab] = useState("overview");
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ padding: "16px 0" }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal }}>Business Dashboard</div>
        <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginTop: 2 }}>GrubScout Partner Portal</div>
      </div>
      <div style={{ display: "flex", borderBottom: `2px solid ${BRAND.colors.gray200}`, marginBottom: 16 }}>
        {["overview","messaging","analytics"].map(t => (
          <button key={t} style={S.dashTab(tab === t)} onClick={() => setTab(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[[BRAND.colors.fire,"47","WiFi Captures"],[BRAND.colors.mint,"312","Phone Numbers"],[BRAND.colors.gold,"1.2K","Map Views"],[BRAND.colors.steel,"89%","Engagement"]].map(([c,v,l],i) => (
              <div key={i} style={{ padding: 16, borderRadius: 14, background: `${c}08`, border: `1px solid ${c}18` }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: c, letterSpacing: "-1px" }}>{v}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: BRAND.colors.gray400, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={S.detailCard}>
            <div style={{ ...S.sectionTitle, marginBottom: 12 }}>Active Fleet</div>
            {FOOD_TRUCKS.filter(t => t.status === "open").map(truck => (
              <div key={truck.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${BRAND.colors.gray100}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 24 }}>{truck.image}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.charcoal }}>{truck.name}</div>
                    <div style={{ fontSize: 12, color: BRAND.colors.gray400 }}>{truck.lastSeen}</div>
                  </div>
                </div>
                <span style={{ padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, background: `${BRAND.colors.mint}15`, color: BRAND.colors.mint }}>📶 {truck.wifiConnected}</span>
              </div>
            ))}
          </div>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>Monthly Revenue</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100, marginTop: 8 }}>
              {[45,62,58,78,85,92,88,105,112,98,125,140].map((v,i) => (
                <div key={i} style={{ flex: 1, height: `${(v/140)*100}%`, borderRadius: "6px 6px 0 0", background: i === 11 ? `linear-gradient(180deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})` : `${BRAND.colors.fire}18` }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 11, color: BRAND.colors.gray400 }}>Jan</span>
              <span style={{ fontSize: 11, color: BRAND.colors.gray400 }}>Dec</span>
            </div>
          </div>
        </>
      )}

      {tab === "messaging" && (
        <div style={S.detailCard}>
          <div style={S.sectionTitle}>SMS Campaigns</div>
          {[
            { n:"Tuesday Brisket Deal",s:245,o:189,r:47,st:"active" },
            { n:"Weekend Popup Alert",s:312,o:228,r:62,st:"scheduled" },
            { n:"New Menu Launch",s:180,o:142,r:38,st:"completed" },
          ].map((c,i) => (
            <div key={i} style={{ padding: "14px 0", borderBottom: i < 2 ? `1px solid ${BRAND.colors.gray100}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.charcoal }}>{c.n}</span>
                <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 10, fontWeight: 700, textTransform: "uppercase", background: c.st === "active" ? `${BRAND.colors.mint}15` : c.st === "scheduled" ? `${BRAND.colors.gold}15` : `${BRAND.colors.gray400}10`, color: c.st === "active" ? BRAND.colors.mint : c.st === "scheduled" ? BRAND.colors.gold : BRAND.colors.gray400 }}>{c.st}</span>
              </div>
              <div style={{ display: "flex", gap: 20, fontSize: 12, color: BRAND.colors.gray400 }}>
                <span>Sent: <b style={{ color: BRAND.colors.gray600 }}>{c.s}</b></span>
                <span>Opened: <b style={{ color: BRAND.colors.gray600 }}>{c.o}</b></span>
                <span>Redeemed: <b style={{ color: BRAND.colors.fire }}>{c.r}</b></span>
              </div>
            </div>
          ))}
          <button style={{
            width: "100%", marginTop: 16, padding: 14, borderRadius: 14, border: "none",
            background: `linear-gradient(135deg, ${BRAND.colors.fire}, ${BRAND.colors.fireDark})`,
            color: BRAND.colors.white, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
          }}>+ Create New Campaign</button>
        </div>
      )}

      {tab === "analytics" && (
        <>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>WiFi Analytics</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {[["4,812","Captures","+18%"],["3,294","Unique","+12%"],["42%","Return","+5%"]].map(([v,l,c],i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: BRAND.colors.charcoal }}>{v}</div>
                  <div style={{ fontSize: 11, color: BRAND.colors.gray400 }}>{l}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.colors.mint, marginTop: 4 }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>📡 Router Fleet</div>
            <div style={{
              padding: 16, borderRadius: 14,
              background: `linear-gradient(135deg, ${BRAND.colors.charcoal}, ${BRAND.colors.night})`,
              color: BRAND.colors.white, display: "flex", justifyContent: "space-between",
            }}>
              {[["4/5","Online"],["98.2%","Uptime"],["4G+","Signal"]].map(([v,l],i) => (
                <div key={i}><div style={{ fontSize: 28, fontWeight: 900 }}>{v}</div><div style={{ fontSize: 11, opacity: 0.6 }}>{l}</div></div>
              ))}
            </div>
          </div>
          <div style={S.detailCard}>
            <div style={S.sectionTitle}>Partner Plans</div>
            {[
              { n:"Starter",p:"$49/mo",f:"GPS, map listing, WiFi capture",h:false },
              { n:"Growth",p:"$99/mo",f:"+ SMS campaigns, specials, analytics",h:true },
              { n:"Pro",p:"$199/mo",f:"Unlimited SMS, priority, API access",h:false },
            ].map((pl,i) => (
              <div key={i} style={{
                padding: 16, borderRadius: 14, marginBottom: 10,
                background: pl.h ? `linear-gradient(135deg, ${BRAND.colors.fire}08, ${BRAND.colors.gold}10)` : BRAND.colors.gray100,
                border: pl.h ? `2px solid ${BRAND.colors.fire}25` : `1px solid ${BRAND.colors.gray200}`,
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.colors.charcoal }}>
                    {pl.n} {pl.h && <span style={{ padding: "2px 8px", borderRadius: 6, background: `${BRAND.colors.gold}18`, color: BRAND.colors.fireDark, fontSize: 11, fontWeight: 700, marginLeft: 6 }}>🔥 Popular</span>}
                  </div>
                  <div style={{ fontSize: 12, color: BRAND.colors.gray400, marginTop: 4 }}>{pl.f}</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, color: BRAND.colors.fire }}>{pl.p}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function GrubScout() {
  const [activeView, setActiveView] = useState("discover");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeMood, setActiveMood] = useState(null);
  const [selectedTruck, setSelectedTruck] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showMoodPicker, setShowMoodPicker] = useState(false);

  // Following & preferences
  const [followedIds, setFollowedIds] = useState(new Set([1, 2, 4]));
  const [preferences, setPreferences] = useState({
    1: { notificationsOn: true, dealsAndCoupons: true, nearbyAlerts: true, menuUpdates: false, announcements: false, nearbyDistance: "1 mi" },
    2: { notificationsOn: true, dealsAndCoupons: true, nearbyAlerts: true, menuUpdates: true, announcements: false, nearbyDistance: "2 mi" },
    4: { notificationsOn: false, dealsAndCoupons: true, nearbyAlerts: false, menuUpdates: false, announcements: false, nearbyDistance: "1 mi" },
  });

  // Loyalty
  const [loyaltyPoints] = useState(385);
  const [loyaltyLevel] = useState("Explorer");

  const toggleFollow = (id) => {
    setFollowedIds(prev => {
      const n = new Set(prev);
      if (n.has(id)) { n.delete(id); setPreferences(p => { const np = { ...p }; delete np[id]; return np; }); }
      else { n.add(id); setPreferences(p => ({ ...p, [id]: { notificationsOn: true, dealsAndCoupons: true, nearbyAlerts: true, menuUpdates: false, announcements: false, nearbyDistance: "1 mi" } })); }
      return n;
    });
  };

  const updatePreference = (id, key, val) => {
    setPreferences(p => ({ ...p, [id]: { ...p[id], [key]: val } }));
  };

  const filteredTrucks = FOOD_TRUCKS.filter(truck => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || truck.name.toLowerCase().includes(q) || truck.cuisine.toLowerCase().includes(q) || truck.tags.some(t => t.toLowerCase().includes(q));
    const matchFilter = activeFilter === "All" || truck.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())) || truck.cuisine.toLowerCase().includes(activeFilter.toLowerCase());
    const matchMood = !activeMood || truck.moods?.includes(activeMood);
    return matchSearch && matchFilter && matchMood;
  });

  const followedTrucks = FOOD_TRUCKS.filter(t => followedIds.has(t.id));
  const dailyPick = FOOD_TRUCKS.find(t => !followedIds.has(t.id) && t.status === "open") || FOOD_TRUCKS[2];

  const openDetail = (truck) => { setSelectedTruck(truck); setTimeout(() => setShowDetail(true), 10); };
  const closeDetail = () => { setShowDetail(false); setTimeout(() => setSelectedTruck(null), 350); };

  const showSearch = ["discover", "feed"].includes(activeView);

  return (
    <div style={S.app}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Archivo+Black&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={S.header}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: showSearch ? 16 : 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={S.logoIcon}>🔍</div>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, fontWeight: 900, color: BRAND.colors.white, letterSpacing: "-0.5px" }}>{BRAND.name}</div>
              <div style={{ fontSize: 10, color: BRAND.colors.fireLight, letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600 }}>{BRAND.tagline}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {/* Points badge */}
            <div onClick={() => setActiveView("rewards")} style={{
              padding: "6px 12px", borderRadius: 10,
              background: `${BRAND.colors.gold}20`, border: `1px solid ${BRAND.colors.gold}30`,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
            }}>
              <span style={{ fontSize: 12 }}>🏆</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: BRAND.colors.gold }}>{loyaltyPoints}</span>
            </div>
            <div style={S.iconBtn(false)}>🔔</div>
            <div style={S.iconBtn(activeView === "profile")} onClick={() => setActiveView(activeView === "profile" ? "discover" : "profile")}>👤</div>
          </div>
        </div>
        {showSearch && (
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18, opacity: 0.5 }}>🔍</span>
            <input style={S.searchInput} placeholder="Search food trucks, cuisines..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        )}
      </div>

      {/* ── DISCOVER VIEW ── */}
      {activeView === "discover" && (
        <>
          {/* Cuisine Filters */}
          <div style={{ display: "flex", gap: 8, padding: "12px 20px", overflowX: "auto", scrollbarWidth: "none" }}>
            {CUISINE_FILTERS.map(f => (
              <button key={f} style={S.filterChip(activeFilter === f)} onClick={() => { setActiveFilter(f); setActiveMood(null); }}>{f}</button>
            ))}
          </div>

          {/* Mood Toggle */}
          <div style={{ padding: "0 20px 8px" }}>
            <button onClick={() => setShowMoodPicker(!showMoodPicker)} style={{
              width: "100%", padding: "12px 16px", borderRadius: 14,
              border: showMoodPicker ? `2px solid ${BRAND.colors.purple}30` : `1.5px solid ${BRAND.colors.gray200}`,
              background: showMoodPicker ? `${BRAND.colors.purple}06` : BRAND.colors.white,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              fontSize: 14, fontWeight: 700,
              color: showMoodPicker ? BRAND.colors.purple : BRAND.colors.gray600,
            }}>
              {activeMood ? `${MOODS.find(m => m.id === activeMood)?.icon} ${MOODS.find(m => m.id === activeMood)?.label}` : "🎯 What are you craving?"}
              {activeMood && <span onClick={(e) => { e.stopPropagation(); setActiveMood(null); setShowMoodPicker(false); }} style={{
                marginLeft: 4, width: 20, height: 20, borderRadius: "50%",
                background: `${BRAND.colors.gray400}20`, display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, color: BRAND.colors.gray400,
              }}>✕</span>}
            </button>
          </div>

          {showMoodPicker && <MoodDiscovery onSelectMood={(m) => { setActiveMood(m); if (m) setShowMoodPicker(false); }} activeMood={activeMood} />}

          {/* Map */}
          <TruckMap trucks={filteredTrucks} selectedTruck={selectedTruck} onSelectTruck={openDetail} />

          {/* Daily Scout Pick */}
          {!activeMood && !searchQuery && <DailyScoutPick truck={dailyPick} onOpen={openDetail} />}

          {/* Loyalty Banner */}
          {!activeMood && !searchQuery && (
            <LoyaltyBanner points={loyaltyPoints} level={loyaltyLevel} onTap={() => setActiveView("rewards")} />
          )}

          {/* Results */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px 12px" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.colors.charcoal }}>
              {activeMood ? `${MOODS.find(m => m.id === activeMood)?.icon} ${MOODS.find(m => m.id === activeMood)?.label}` : "Nearby"}
            </div>
            <div style={{ fontSize: 13, color: BRAND.colors.gray400, fontWeight: 500 }}>{filteredTrucks.length} found</div>
          </div>
          {filteredTrucks.map(truck => (
            <TruckCard key={truck.id} truck={truck} onClick={() => openDetail(truck)} followedIds={followedIds} />
          ))}
          {filteredTrucks.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🤷</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.colors.charcoal }}>No matches</div>
              <div style={{ fontSize: 13, color: BRAND.colors.gray400, marginTop: 4 }}>Try a different mood or filter</div>
              <button onClick={() => { setActiveMood(null); setActiveFilter("All"); setSearchQuery(""); }} style={{
                marginTop: 14, padding: "10px 24px", borderRadius: 12, border: "none",
                background: BRAND.colors.fire, color: BRAND.colors.white,
                fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>Clear Filters</button>
            </div>
          )}
          <div style={{ height: 80 }} />
        </>
      )}

      {/* ── FEED VIEW ── */}
      {activeView === "feed" && <LiveFeedView posts={FEED_POSTS} onOpenTruck={openDetail} />}

      {/* ── REWARDS VIEW ── */}
      {activeView === "rewards" && <RewardsView points={loyaltyPoints} level={loyaltyLevel} />}

      {/* ── EVENTS VIEW ── */}
      {activeView === "events" && <EventsView />}

      {/* ── MY TRUCKS VIEW ── */}
      {activeView === "profile" && (
        <MyTrucksView followedTrucks={followedTrucks} preferences={preferences}
          onUpdatePreference={updatePreference} onUnfollow={toggleFollow} onOpenDetail={openDetail} />
      )}

      {/* ── BUSINESS DASHBOARD ── */}
      {activeView === "dashboard" && <BusinessDashboard />}

      {/* Detail Overlay */}
      <TruckDetail truck={selectedTruck} show={showDetail} onClose={closeDetail}
        isFollowed={selectedTruck ? followedIds.has(selectedTruck.id) : false} onToggleFollow={toggleFollow} />

      {/* Bottom Navigation */}
      <div style={S.bottomNav}>
        {[
          ["discover", "🔍", "Discover"],
          ["feed", "📡", "Feed"],
          ["rewards", "🏆", "Rewards"],
          ["events", "📅", "Events"],
          ["dashboard", "📊", "Business"],
        ].map(([key, icon, label]) => (
          <button key={key} style={S.navItem(activeView === key)} onClick={() => setActiveView(key)}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            {label}
            {key === "feed" && (
              <span style={{
                position: "absolute", top: 2, right: "50%", marginRight: -16,
                width: 8, height: 8, borderRadius: "50%", background: BRAND.colors.fire,
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
