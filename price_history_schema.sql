-- ==========================================
-- PRICE HISTORY TABLE (For Charts)
-- Run this in Supabase SQL Editor
-- ==========================================

-- 6. Price History Table
create table public.price_history (
  id uuid default uuid_generate_v4() primary key,
  crop_name text not null,
  price numeric not null,
  date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.price_history enable row level security;

-- Policies
create policy "Price history is viewable by everyone" 
on price_history for select using (true);

-- Seed Data (Historical Prices for Charts)
insert into public.price_history (crop_name, price, date) values
-- Wheat History
('Wheat', 2350, current_date - interval '6 days'),
('Wheat', 2380, current_date - interval '5 days'),
('Wheat', 2400, current_date - interval '4 days'),
('Wheat', 2420, current_date - interval '3 days'),
('Wheat', 2450, current_date - interval '2 days'),
('Wheat', 2480, current_date - interval '1 day'),
('Wheat', 2500, current_date),

-- Rice History
('Rice', 3200, current_date - interval '6 days'),
('Rice', 3250, current_date - interval '5 days'),
('Rice', 3300, current_date - interval '4 days'),
('Rice', 3350, current_date - interval '3 days'),
('Rice', 3380, current_date - interval '2 days'),
('Rice', 3400, current_date - interval '1 day'),
('Rice', 3420, current_date);
