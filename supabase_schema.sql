-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Enum for User Roles
create type user_role as enum ('farmer', 'buyer', 'logistics');

-- 2. Profiles Table (Extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  role user_role not null default 'farmer',
  name text,
  location text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Crops Table
create table public.crops (
  id uuid default uuid_generate_v4() primary key,
  farmer_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  variety text,
  quantity text, -- stored as string e.g., "500 kg"
  price numeric,
  description text,
  status text default 'listed', -- 'listed', 'sold', 'storage'
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Market Prices (For the ticker)
create table public.market_prices (
  id uuid default uuid_generate_v4() primary key,
  crop_name text not null,
  price numeric not null,
  trend numeric, -- e.g., +1.5 or -0.8
  location text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.crops enable row level security;
alter table public.market_prices enable row level security;

-- Policies

-- Profiles: Public read, Self update
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Crops: Public read, Farmer update own
create policy "Crops are viewable by everyone."
  on crops for select
  using ( true );

create policy "Farmers can insert their own crops."
  on crops for insert
  with check ( auth.uid() = farmer_id );

create policy "Farmers can update/delete their own crops."
  on crops for all
  using ( auth.uid() = farmer_id );

-- Market Prices: Public read
create policy "Market prices are viewable by everyone."
  on market_prices for select
  using ( true );

-- Function to handle new user signup (Trigger)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role, name)
  values (new.id, new.email, 'farmer', new.raw_user_meta_data->>'name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Seed Data (Optional)
insert into public.market_prices (crop_name, price, trend, location) values
('Wheat', 2150, 1.5, 'Punjab'),
('Rice', 3400, -0.8, 'Haryana'),
('Cotton', 6200, 2.1, 'Gujarat');
