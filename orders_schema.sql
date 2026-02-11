-- ==========================================
-- ORDERS TABLE (For Web3 Transactions)
-- Run this in Supabase SQL Editor
-- ==========================================

-- 5. Orders Table
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  buyer_id uuid references public.profiles(id) on delete set null,
  product_id uuid references public.crops(id) on delete set null,
  
  -- Core Order Details
  quantity numeric not null,
  total_amount numeric not null,
  status text default 'pending', -- 'pending', 'confirmed', 'shipped', 'delivered'
  
  -- Web3 Traceability
  transaction_hash text, -- Stores the Blockchain Transaction Hash
  smart_contract_address text,

  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.orders enable row level security;

-- Policies for Orders

-- Buyers can see their own orders
create policy "Buyers can view their own orders" 
on orders for select using (auth.uid() = buyer_id);

-- Farmers can see orders for their products (Complex Join Policy)
-- Note: Supabase policies can be complex. Simpler approach:
-- Allow reading orders if you are the buyer OR the seller (via product)
create policy "Farmers can view orders for their products"
on orders for select
using (
  exists (
    select 1 from products
    where products.id = orders.product_id
    and products.farmer_id = auth.uid()
  )
);

-- Buyers can create orders
create policy "Buyers can create orders" 
on orders for insert 
with check (auth.uid() = buyer_id);

-- Farmers/Logistics can update order status
create policy "Farmers can update order status" 
on orders for update
using (
  exists (
    select 1 from products
    where products.id = orders.product_id
    and products.farmer_id = auth.uid()
  )
);
