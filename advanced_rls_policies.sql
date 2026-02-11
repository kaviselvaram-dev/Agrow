-- ==========================================
-- ADVANCED SECURITY POLICIES (RLS)
-- Run this in Supabase SQL Editor
-- ==========================================

-- 1. Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 2. PROFILES POLICIES
-- Users can view their own profile
CREATE POLICY "Public profiles are viewable by everyone" 
ON profiles FOR SELECT USING (true);

-- Users can insert their own profile (during signup)
CREATE POLICY "Users can insert their own profile" 
ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Users can update ONLY their own profile
CREATE POLICY "Users can update own profile" 
ON profiles FOR UPDATE USING (auth.uid() = id);

-- 3. PRODUCTS (CROPS) POLICIES
-- Everyone can view available products
CREATE POLICY "Products are viewable by everyone" 
ON products FOR SELECT USING (true);

-- Only authenticated users with role 'farmer' can insert products
-- Note: This assumes you have a 'role' column in profiles. 
-- For simplicity, we check if the user is authenticated and matches the farmer_id.
CREATE POLICY "Farmers can insert their own products" 
ON products FOR INSERT 
WITH CHECK (
  auth.uid() = farmer_id 
  AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'farmer')
);

-- Farmers can update ONLY their own products
CREATE POLICY "Farmers can update their own products" 
ON products FOR UPDATE 
USING (auth.uid() = farmer_id);

-- Farmers can delete ONLY their own products
CREATE POLICY "Farmers can delete their own products" 
ON products FOR DELETE 
USING (auth.uid() = farmer_id);

-- 4. STORAGE POLICIES (If using Supabase Storage)
-- Assuming bucket name is 'crop-images'
-- Allow public read access
-- CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING ( bucket_id = 'crop-images' );

-- Allow authenticated uploads
-- CREATE POLICY "Authenticated Uploads" ON storage.objects FOR INSERT WITH CHECK ( bucket_id = 'crop-images' AND auth.role() = 'authenticated' );
