-- ═══════════════════════════════════════════════════════════════
-- RLS Policies
-- ═══════════════════════════════════════════════════════════════

-- Profiles: anyone can read, users can update their own
create policy "Profiles are viewable by everyone"
  on profiles for select using (true);

create policy "Users can update their own profile"
  on profiles for update using (auth.uid() = id);

create policy "Users can insert their own profile"
  on profiles for insert with check (auth.uid() = id);

-- Trucks: anyone can read, owners can manage their own
create policy "Trucks are viewable by everyone"
  on trucks for select using (true);

create policy "Owners can insert their own trucks"
  on trucks for insert with check (auth.uid() = owner_id);

create policy "Owners can update their own trucks"
  on trucks for update using (auth.uid() = owner_id);

create policy "Owners can delete their own trucks"
  on trucks for delete using (auth.uid() = owner_id);

-- Menu Items: anyone can read, truck owners can manage
create policy "Menu items are viewable by everyone"
  on menu_items for select using (true);

create policy "Truck owners can insert menu items"
  on menu_items for insert
  with check (exists (select 1 from trucks where trucks.id = menu_items.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can update menu items"
  on menu_items for update
  using (exists (select 1 from trucks where trucks.id = menu_items.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can delete menu items"
  on menu_items for delete
  using (exists (select 1 from trucks where trucks.id = menu_items.truck_id and trucks.owner_id = auth.uid()));

-- Specials: anyone can read, truck owners can manage
create policy "Specials are viewable by everyone"
  on specials for select using (true);

create policy "Truck owners can insert specials"
  on specials for insert
  with check (exists (select 1 from trucks where trucks.id = specials.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can update specials"
  on specials for update
  using (exists (select 1 from trucks where trucks.id = specials.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can delete specials"
  on specials for delete
  using (exists (select 1 from trucks where trucks.id = specials.truck_id and trucks.owner_id = auth.uid()));

-- Reviews: anyone can read, authenticated users can create, users can manage their own
create policy "Reviews are viewable by everyone"
  on reviews for select using (true);

create policy "Authenticated users can insert reviews"
  on reviews for insert with check (auth.uid() = user_id);

create policy "Users can update their own reviews"
  on reviews for update using (auth.uid() = user_id);

create policy "Users can delete their own reviews"
  on reviews for delete using (auth.uid() = user_id);

-- Events: anyone can read (admin-managed, no insert/update policies for regular users)
create policy "Events are viewable by everyone"
  on events for select using (true);

-- Feed Posts: anyone can read, truck owners can manage
create policy "Feed posts are viewable by everyone"
  on feed_posts for select using (true);

create policy "Truck owners can insert feed posts"
  on feed_posts for insert
  with check (exists (select 1 from trucks where trucks.id = feed_posts.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can update feed posts"
  on feed_posts for update
  using (exists (select 1 from trucks where trucks.id = feed_posts.truck_id and trucks.owner_id = auth.uid()));

create policy "Truck owners can delete feed posts"
  on feed_posts for delete
  using (exists (select 1 from trucks where trucks.id = feed_posts.truck_id and trucks.owner_id = auth.uid()));

-- Follows: authenticated users can manage their own follows
create policy "Users can view their own follows"
  on follows for select using (auth.uid() = user_id);

create policy "Users can insert their own follows"
  on follows for insert with check (auth.uid() = user_id);

create policy "Users can update their own follows"
  on follows for update using (auth.uid() = user_id);

create policy "Users can delete their own follows"
  on follows for delete using (auth.uid() = user_id);

-- Post Likes: authenticated users can manage their own likes
create policy "Users can view their own likes"
  on post_likes for select using (auth.uid() = user_id);

create policy "Users can insert their own likes"
  on post_likes for insert with check (auth.uid() = user_id);

create policy "Users can delete their own likes"
  on post_likes for delete using (auth.uid() = user_id);
