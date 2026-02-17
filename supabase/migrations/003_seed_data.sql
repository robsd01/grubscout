-- ═══════════════════════════════════════════════════════════════
-- Seed Data — from prototype mock data
-- ═══════════════════════════════════════════════════════════════

-- Use fixed UUIDs so we can reference trucks in menu_items, specials, etc.
-- Truck IDs
-- 1: Smokin' Wheels BBQ     = 00000000-0000-0000-0000-000000000001
-- 2: Seoul Street Tacos     = 00000000-0000-0000-0000-000000000002
-- 3: The Crêpe Escape       = 00000000-0000-0000-0000-000000000003
-- 4: Fired Up Pizza Co.     = 00000000-0000-0000-0000-000000000004
-- 5: Green Machine           = 00000000-0000-0000-0000-000000000005

-- ── Trucks ────────────────────────────────────────────────────
insert into trucks (id, name, cuisine, description, emoji, phone, hours, price_range, status, tags, moods, avg_wait, latitude, longitude, rating, review_count) values
  ('00000000-0000-0000-0000-000000000001', 'Smokin'' Wheels BBQ', 'BBQ', 'Award-winning smoked brisket, pulled pork, and ribs. Low & slow since 2019.', '🔥', '(602) 555-0147', '11AM - 9PM', '$$', 'open', '{"BBQ","Southern","Smoked Meats","Comfort Food"}', '{"comfort","hearty","spicy"}', '8 min', 33.4484, -112.0740, 4.8, 342),
  ('00000000-0000-0000-0000-000000000002', 'Seoul Street Tacos', 'Korean-Mexican Fusion', 'Korean-Mexican fusion that''ll blow your mind. Kimchi meets carne asada.', '🌮', '(602) 555-0293', '11:30AM - 10PM', '$$', 'open', '{"Korean","Mexican","Fusion","Tacos","Spicy"}', '{"adventurous","spicy","quick"}', '12 min', 33.4500, -112.0680, 4.9, 518),
  ('00000000-0000-0000-0000-000000000003', 'The Crêpe Escape', 'French', 'Authentic French crêpes, both sweet and savory. Parisian street food in Phoenix.', '🇫🇷', '(602) 555-0381', '8AM - 3PM', '$$', 'open', '{"French","Crêpes","Breakfast","Brunch","Sweet"}', '{"sweet","brunch"}', '6 min', 33.4520, -112.0770, 4.7, 189),
  ('00000000-0000-0000-0000-000000000004', 'Fired Up Pizza Co.', 'Pizza', 'Wood-fired Neapolitan pizza from a custom-built truck oven. 90-second pies.', '🍕', '(602) 555-0462', '11AM - 11PM', '$$', 'open', '{"Pizza","Italian","Wood-Fired","Family"}', '{"comfort","hearty"}', '10 min', 33.4460, -112.0650, 4.6, 267),
  ('00000000-0000-0000-0000-000000000005', 'Green Machine', 'Vegan', '100% plant-based comfort food. Proving vegan can be indulgent.', '🌱', '(602) 555-0519', '10AM - 7PM', '$$', 'closed', '{"Vegan","Plant-Based","Healthy"}', '{"healthy","adventurous"}', '7 min', 33.4540, -112.0800, 4.5, 156);

-- ── Menu Items ────────────────────────────────────────────────
-- Smokin' Wheels BBQ
insert into menu_items (truck_id, name, price, popular, sort_order) values
  ('00000000-0000-0000-0000-000000000001', 'Brisket Plate', 16.99, true, 1),
  ('00000000-0000-0000-0000-000000000001', 'Pulled Pork Sandwich', 12.99, false, 2),
  ('00000000-0000-0000-0000-000000000001', 'Smoked Wings (8pc)', 14.99, true, 3),
  ('00000000-0000-0000-0000-000000000001', 'Mac & Cheese', 6.99, false, 4),
  ('00000000-0000-0000-0000-000000000001', 'Cornbread', 3.99, false, 5),
  ('00000000-0000-0000-0000-000000000001', 'Sweet Tea', 2.99, false, 6);

-- Seoul Street Tacos
insert into menu_items (truck_id, name, price, popular, sort_order) values
  ('00000000-0000-0000-0000-000000000002', 'Bulgogi Tacos (3)', 13.99, true, 1),
  ('00000000-0000-0000-0000-000000000002', 'Kimchi Quesadilla', 11.99, false, 2),
  ('00000000-0000-0000-0000-000000000002', 'Korean Fried Chicken Burrito', 14.99, true, 3),
  ('00000000-0000-0000-0000-000000000002', 'Japchae Nachos', 10.99, false, 4),
  ('00000000-0000-0000-0000-000000000002', 'Boba Tea', 5.99, false, 5);

-- The Crêpe Escape
insert into menu_items (truck_id, name, price, popular, sort_order) values
  ('00000000-0000-0000-0000-000000000003', 'Nutella & Banana Crêpe', 10.99, true, 1),
  ('00000000-0000-0000-0000-000000000003', 'Ham & Gruyère Crêpe', 12.99, false, 2),
  ('00000000-0000-0000-0000-000000000003', 'Strawberry Cream Crêpe', 11.99, false, 3),
  ('00000000-0000-0000-0000-000000000003', 'Croque Monsieur Crêpe', 13.99, true, 4),
  ('00000000-0000-0000-0000-000000000003', 'French Press Coffee', 4.99, false, 5);

-- Fired Up Pizza Co.
insert into menu_items (truck_id, name, price, popular, sort_order) values
  ('00000000-0000-0000-0000-000000000004', 'Margherita', 12.99, true, 1),
  ('00000000-0000-0000-0000-000000000004', 'Pepperoni & Hot Honey', 14.99, true, 2),
  ('00000000-0000-0000-0000-000000000004', 'Truffle Mushroom', 15.99, false, 3),
  ('00000000-0000-0000-0000-000000000004', 'Caesar Salad', 8.99, false, 4),
  ('00000000-0000-0000-0000-000000000004', 'Garlic Knots (6)', 6.99, false, 5);

-- Green Machine
insert into menu_items (truck_id, name, price, popular, sort_order) values
  ('00000000-0000-0000-0000-000000000005', 'Impossible Smash Burger', 13.99, true, 1),
  ('00000000-0000-0000-0000-000000000005', 'Cauliflower Wings', 10.99, false, 2),
  ('00000000-0000-0000-0000-000000000005', 'Loaded Sweet Potato Fries', 9.99, true, 3),
  ('00000000-0000-0000-0000-000000000005', 'Açaí Bowl', 12.99, false, 4),
  ('00000000-0000-0000-0000-000000000005', 'Cold-Pressed Juice', 7.99, false, 5);

-- ── Specials ──────────────────────────────────────────────────
insert into specials (truck_id, title, description, code, is_active) values
  ('00000000-0000-0000-0000-000000000001', '🔥 Tuesday Brisket Deal', 'Half-pound brisket plate + 2 sides for $14.99', 'TUESBBQ', true),
  ('00000000-0000-0000-0000-000000000001', '📲 WiFi Welcome', 'Connect to our WiFi & get 10% off your first order!', 'WIFIBBQ', true),
  ('00000000-0000-0000-0000-000000000002', '🌮 Taco Tuesday Fusion', '3 bulgogi tacos + boba for $15.99', 'FUSIONTUE', true),
  ('00000000-0000-0000-0000-000000000003', '☀️ Morning Special', 'Any crêpe + coffee for $12.99 before 10AM', 'BONJOUR', true),
  ('00000000-0000-0000-0000-000000000004', '🍕 Family Friday', '2 large pies + garlic knots for $29.99', 'FAMFRI', true);

-- ── Events ────────────────────────────────────────────────────
insert into events (title, description, date, start_time, end_time, location, truck_count, featured) values
  ('Friday Food Truck Rally', '8 trucks, live music, craft beer garden', '2026-02-20', '17:00', '22:00', 'Heritage Square', 8, true),
  ('Taco Throwdown', '5 taco trucks compete for Best Taco crown — you''re the judge!', '2026-02-21', '12:00', '18:00', 'Civic Space Park', 5, true),
  ('Sunday Brunch Market', 'Brunch trucks + coffee + local artisans', '2026-02-22', '09:00', '14:00', 'Roosevelt Row', 6, false),
  ('Vegan Night Market', '100% plant-based food truck celebration', '2026-02-25', '18:00', '21:00', 'Hance Park', 4, false),
  ('Pizza & Pints Festival', 'Wood-fired pizza trucks paired with local breweries', '2026-02-28', '16:00', '22:00', 'The Churchill', 6, false);

-- ── Feed Posts ────────────────────────────────────────────────
insert into feed_posts (truck_id, type, text, deal_code, expires_at, location, like_count, comment_count, created_at) values
  ('00000000-0000-0000-0000-000000000001', 'flash_deal', '🚨 FLASH DEAL: Free cornbread with any plate for the next 90 minutes! We made extra today.', 'FREECORN', now() + interval '78 minutes', null, 34, 8, now() - interval '12 minutes'),
  ('00000000-0000-0000-0000-000000000002', 'photo', 'Fresh batch of bulgogi just hit the grill. The smell alone is worth the trip 🤤', null, null, null, 67, 12, now() - interval '28 minutes'),
  ('00000000-0000-0000-0000-000000000004', 'location', 'Just pulled up to Roosevelt Row! Come grab a fresh pie — we''ll be here until 10PM tonight.', null, null, 'Roosevelt Row Arts District', 23, 5, now() - interval '45 minutes'),
  ('00000000-0000-0000-0000-000000000003', 'flash_deal', '☕ First 20 people: FREE upgrade to large French press with any crêpe order!', 'LARGEPRESS', now() + interval '35 minutes', null, 45, 15, now() - interval '1 hour'),
  ('00000000-0000-0000-0000-000000000002', 'announcement', '🆕 NEW MENU ITEM ALERT: Gochujang Honey Chicken Tacos dropping tomorrow! Be the first to try them.', null, null, null, 112, 28, now() - interval '2 hours'),
  ('00000000-0000-0000-0000-000000000001', 'photo', '14 hours of smoking and this brisket is PERFECT. Limited quantity today — when it''s gone, it''s gone.', null, null, null, 89, 19, now() - interval '3 hours');
