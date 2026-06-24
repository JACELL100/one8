"""Supabase client initialization and helper functions."""

import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Missing Supabase credentials in .env file")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


def get_supabase_client() -> Client:
    """Get the initialized Supabase client."""
    return supabase


# Helper functions for common operations
async def get_all_products():
    """Fetch all products from the database."""
    response = supabase.table("products").select("*").execute()
    return response.data


async def get_product_by_id(product_id: str):
    """Fetch a single product by ID."""
    response = supabase.table("products").select("*").eq("id", product_id).execute()
    return response.data[0] if response.data else None


async def get_all_leather_types():
    """Fetch all leather types."""
    response = supabase.table("leather_types").select("*").execute()
    return response.data


async def get_leather_type_by_name(name: str):
    """Fetch a leather type by name."""
    response = supabase.table("leather_types").select("*").eq("name", name).execute()
    return response.data[0] if response.data else None


async def get_care_tips(leather_type: str = None, climate_type: str = None):
    """Fetch care tips filtered by leather type and/or climate."""
    query = supabase.table("care_tips").select("*")
    
    if leather_type:
        query = query.eq("leather_type", leather_type)
    if climate_type:
        query = query.eq("climate_type", climate_type)
    
    response = query.execute()
    return response.data


async def get_city_climate(city: str):
    """Fetch climate data for a specific city."""
    response = supabase.table("city_climate").select("*").ilike("city", city).execute()
    return response.data[0] if response.data else None


async def get_patina_stages(leather_type: str, color: str = None):
    """Fetch patina stages for a leather type and optional color."""
    query = supabase.table("patina_stages").select("*").eq("leather_type", leather_type)
    
    if color:
        query = query.eq("color", color)
    
    response = query.order("stage").execute()
    return response.data
