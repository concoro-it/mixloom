create extension if not exists vector;

create table if not exists cocktails (
  id uuid primary key default gen_random_uuid(),
  recipe_id text unique not null,
  title text not null,
  slug text unique not null,
  description text,
  review text,
  history text,
  image_url text,
  gallery jsonb default '[]',
  taste_profile smallint check (taste_profile between 1 and 10),
  strength smallint check (strength between 1 and 10),
  calories integer,
  glass text,
  keywords jsonb default '[]',
  aggregate_rating jsonb,
  ingredients jsonb not null default '[]',
  prepare_steps jsonb default '[]',
  how_to_make_steps jsonb default '[]',
  garnish_steps jsonb default '[]',
  allergens jsonb default '[]',
  alcohol_content jsonb default '[]',
  related_cocktails jsonb default '[]',
  taste_vector vector(5),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_url text,
  palate_dna jsonb default '{"sweet":5,"bitter":5,"sour":5,"strong":5,"herbal":5}',
  palate_history jsonb default '[]',
  xp integer default 0,
  level integer default 1,
  tier text default 'apprentice',
  streak_weeks integer default 0,
  streak_last_checkin date,
  streak_freezes integer default 1,
  total_checkins integer default 0,
  total_unique_cocktails integer default 0,
  dominant_journey text default 'explorer',
  is_pro boolean default false,
  created_at timestamptz default now()
);

create table if not exists checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  cocktail_id uuid references cocktails(id),
  rating smallint check (rating between 1 and 5),
  photo_url text,
  tasting_note text,
  made_at_home boolean default false,
  location_name text,
  location_lat double precision,
  location_lng double precision,
  flavor_tags jsonb default '[]',
  created_at timestamptz default now()
);

create table if not exists badges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  icon_url text,
  category text check (category in ('spirit','style','knowledge','social','seasonal','sponsored')),
  criteria jsonb not null,
  tier text check (tier in ('bronze','silver','gold','platinum')),
  is_seasonal boolean default false,
  is_sponsored boolean default false,
  sponsor_name text,
  available_from date,
  available_until date,
  xp_reward integer default 0,
  created_at timestamptz default now()
);

create table if not exists user_badges (
  user_id uuid references profiles(id) on delete cascade,
  badge_id uuid references badges(id),
  earned_at timestamptz default now(),
  primary key (user_id, badge_id)
);

create table if not exists user_bar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  ingredient_name text not null,
  category text,
  added_at timestamptz default now(),
  unique(user_id, ingredient_name)
);

create table if not exists challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  type text check (type in ('daily','weekly','monthly','seasonal','community')),
  criteria jsonb not null,
  xp_reward integer default 50,
  badge_id uuid references badges(id),
  start_date date,
  end_date date,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists user_challenges (
  user_id uuid references profiles(id) on delete cascade,
  challenge_id uuid references challenges(id),
  progress jsonb default '{}',
  completed_at timestamptz,
  primary key (user_id, challenge_id)
);

create table if not exists story_reads (
  user_id uuid references profiles(id) on delete cascade,
  cocktail_id uuid references cocktails(id),
  read_at timestamptz default now(),
  primary key (user_id, cocktail_id)
);

create table if not exists friendships (
  user_id uuid references profiles(id) on delete cascade,
  friend_id uuid references profiles(id) on delete cascade,
  status text check (status in ('pending','accepted','blocked')) default 'pending',
  created_at timestamptz default now(),
  primary key (user_id, friend_id)
);

create index if not exists idx_checkins_user on checkins(user_id);
create index if not exists idx_checkins_cocktail on checkins(cocktail_id);
create index if not exists idx_checkins_created on checkins(created_at desc);
create index if not exists idx_cocktails_taste on cocktails using ivfflat (taste_vector vector_cosine_ops);
create index if not exists idx_cocktails_strength on cocktails(strength);
create index if not exists idx_cocktails_taste_profile on cocktails(taste_profile);
create index if not exists idx_user_badges_user on user_badges(user_id);

alter table profiles enable row level security;
alter table checkins enable row level security;
alter table user_badges enable row level security;
alter table user_bar enable row level security;
alter table user_challenges enable row level security;
alter table story_reads enable row level security;
alter table friendships enable row level security;
alter table cocktails enable row level security;

create policy if not exists cocktails_public_read on cocktails for select using (true);
create policy if not exists profiles_public_read on profiles for select using (true);
create policy if not exists profiles_own_update on profiles for update using (auth.uid() = id);
create policy if not exists checkins_own_insert on checkins for insert with check (auth.uid() = user_id);
create policy if not exists checkins_public_read on checkins for select using (true);
create policy if not exists user_bar_own on user_bar for all using (auth.uid() = user_id);
create policy if not exists user_badges_read on user_badges for select using (true);
create policy if not exists user_badges_own_insert on user_badges for insert with check (auth.uid() = user_id);
