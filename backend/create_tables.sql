-- One8 Patina Lab Database Schema
-- Run this SQL in your Supabase SQL Editor at https://ezpmcqrsxycbqyisjdmq.supabase.co

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Products table
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    leather_type TEXT NOT NULL,
    colors JSONB NOT NULL,
    price INTEGER NOT NULL,
    description TEXT,
    occasions JSONB,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leather types table
CREATE TABLE IF NOT EXISTS public.leather_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    aging_behavior TEXT,
    durability_score INTEGER,
    care_difficulty TEXT,
    patina_stages JSONB,
    characteristics JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Care tips table
CREATE TABLE IF NOT EXISTS public.care_tips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    leather_type TEXT NOT NULL,
    climate_type TEXT NOT NULL,
    tip_title TEXT NOT NULL,
    tip_description TEXT,
    frequency TEXT,
    urgency TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- City climate table
CREATE TABLE IF NOT EXISTS public.city_climate (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city TEXT UNIQUE NOT NULL,
    state TEXT,
    climate_type TEXT,
    avg_humidity INTEGER,
    monsoon_months JSONB,
    winter_months JSONB,
    summer_months JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Patina stages table
CREATE TABLE IF NOT EXISTS public.patina_stages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    leather_type TEXT NOT NULL,
    color TEXT NOT NULL,
    stage TEXT NOT NULL,
    color_shift JSONB NOT NULL,
    description TEXT,
    months INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (optional, but recommended)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leather_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.care_tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_climate ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patina_stages ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access (adjust as needed)
CREATE POLICY "Allow public read access on products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read access on leather_types" ON public.leather_types FOR SELECT USING (true);
CREATE POLICY "Allow public read access on care_tips" ON public.care_tips FOR SELECT USING (true);
CREATE POLICY "Allow public read access on city_climate" ON public.city_climate FOR SELECT USING (true);
CREATE POLICY "Allow public read access on patina_stages" ON public.patina_stages FOR SELECT USING (true);

-- Grant access to anon and authenticated users
GRANT SELECT ON public.products TO anon, authenticated;
GRANT SELECT ON public.leather_types TO anon, authenticated;
GRANT SELECT ON public.care_tips TO anon, authenticated;
GRANT SELECT ON public.city_climate TO anon, authenticated;
GRANT SELECT ON public.patina_stages TO anon, authenticated;
