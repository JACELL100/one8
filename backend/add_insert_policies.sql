-- Add INSERT policies for seeding data
-- Run this in Supabase SQL Editor

-- Allow service role to insert (this is what the backend uses with the service key)
CREATE POLICY "Allow service role insert on products" ON public.products FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow service role insert on leather_types" ON public.leather_types FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow service role insert on care_tips" ON public.care_tips FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow service role insert on city_climate" ON public.city_climate FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow service role insert on patina_stages" ON public.patina_stages FOR INSERT WITH CHECK (true);

-- Also grant INSERT permissions
GRANT INSERT ON public.products TO anon, authenticated;
GRANT INSERT ON public.leather_types TO anon, authenticated;
GRANT INSERT ON public.care_tips TO anon, authenticated;
GRANT INSERT ON public.city_climate TO anon, authenticated;
GRANT INSERT ON public.patina_stages TO anon, authenticated;
