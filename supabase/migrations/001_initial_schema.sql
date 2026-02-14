-- Profiles (extends Supabase auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  role text not null default 'consumer' check (role in ('consumer', 'business_owner', 'admin')),
  loyalty_points integer not null default 0,
  loyalty_level text not null default 'Explorer',
  created_at timestamptz not null default now()
);

-- Food Trucks
create table trucks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id),
  name text not null,
  cuisine text not null,
  description text,
  image_url text,
  emoji text,
  phone text,
  hours text,
  price_range text check (price_range in ('$', '$$', '$$$')),
  status text not null default 'closed' check (status in ('open', 'closed')),
  tags text[] default '{}',
  moods text[] default '{}',
  avg_wait text,
  latitude double precision,
  longitude double precision,
  rating numeric(2,1) not null default 0,
  review_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Menu Items
create table menu_items (
  id uuid primary key default gen_random_uuid(),
  truck_id uuid not null references trucks(id) on delete cascade,
  name text not null,
  price numeric(6,2) not null,
  popular boolean not null default false,
  sort_order integer not null default 0
);

-- Specials / Deals
create table specials (
  id uuid primary key default gen_random_uuid(),
  truck_id uuid not null references trucks(id) on delete cascade,
  title text not null,
  description text,
  code text,
  expires_at timestamptz,
  is_active boolean not null default true
);

-- Reviews
create table reviews (
  id uuid primary key default gen_random_uuid(),
  truck_id uuid not null references trucks(id) on delete cascade,
  user_id uuid not null references profiles(id),
  rating integer not null check (rating between 1 and 5),
  text text,
  helpful_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- Events
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  date date not null,
  start_time time,
  end_time time,
  location text,
  truck_count integer not null default 0,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- Feed Posts
create table feed_posts (
  id uuid primary key default gen_random_uuid(),
  truck_id uuid not null references trucks(id) on delete cascade,
  type text not null check (type in ('flash_deal', 'photo', 'location', 'announcement')),
  text text,
  deal_code text,
  expires_at timestamptz,
  photo_url text,
  location text,
  like_count integer not null default 0,
  comment_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- User Follows
create table follows (
  user_id uuid not null references profiles(id) on delete cascade,
  truck_id uuid not null references trucks(id) on delete cascade,
  notifications_on boolean not null default true,
  deals_and_coupons boolean not null default true,
  nearby_alerts boolean not null default true,
  menu_updates boolean not null default true,
  announcements boolean not null default true,
  nearby_distance text not null default '1 mi',
  created_at timestamptz not null default now(),
  primary key (user_id, truck_id)
);

-- Post Likes
create table post_likes (
  user_id uuid not null references profiles(id) on delete cascade,
  post_id uuid not null references feed_posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table trucks enable row level security;
alter table menu_items enable row level security;
alter table specials enable row level security;
alter table reviews enable row level security;
alter table events enable row level security;
alter table feed_posts enable row level security;
alter table follows enable row level security;
alter table post_likes enable row level security;
