-- Run this in your Supabase SQL Editor to fix the user creation trigger

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role, name)
  values (
    new.id, 
    new.email, 
    -- Use the role from metadata, or default to 'farmer' if not provided/invalid
    COALESCE((new.raw_user_meta_data->>'role')::user_role, 'farmer'), 
    -- Use full_name from metadata
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;
