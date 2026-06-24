"""Seed Supabase database with One8 Select product and leather data."""

import os
from supabase import create_client
from dotenv import load_dotenv
import uuid

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)


def create_tables():
    """Create database tables if they don't exist."""
    print("Note: Tables should be created via Supabase dashboard SQL editor")
    print("""
    Run this SQL in Supabase dashboard:
    
    -- Products table
    CREATE TABLE IF NOT EXISTS products (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        leather_type TEXT NOT NULL,
        colors JSONB NOT NULL,
        price INTEGER NOT NULL,
        description TEXT,
        occasions JSONB,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
    );
    
    -- Leather types table
    CREATE TABLE IF NOT EXISTS leather_types (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT UNIQUE NOT NULL,
        description TEXT,
        aging_behavior TEXT,
        durability_score INTEGER,
        care_difficulty TEXT,
        patina_stages JSONB,
        characteristics JSONB,
        created_at TIMESTAMP DEFAULT NOW()
    );
    
    -- Care tips table
    CREATE TABLE IF NOT EXISTS care_tips (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        leather_type TEXT NOT NULL,
        climate_type TEXT NOT NULL,
        tip_title TEXT NOT NULL,
        tip_description TEXT,
        frequency TEXT,
        urgency TEXT,
        created_at TIMESTAMP DEFAULT NOW()
    );
    
    -- City climate table
    CREATE TABLE IF NOT EXISTS city_climate (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        city TEXT UNIQUE NOT NULL,
        state TEXT,
        climate_type TEXT,
        avg_humidity INTEGER,
        monsoon_months JSONB,
        winter_months JSONB,
        summer_months JSONB,
        created_at TIMESTAMP DEFAULT NOW()
    );
    
    -- Patina stages table
    CREATE TABLE IF NOT EXISTS patina_stages (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        leather_type TEXT NOT NULL,
        color TEXT NOT NULL,
        stage TEXT NOT NULL,
        color_shift JSONB NOT NULL,
        description TEXT,
        months INTEGER,
        created_at TIMESTAMP DEFAULT NOW()
    );
    """)


def seed_leather_types():
    """Seed leather types data."""
    leather_types = [
        {
            "name": "Full-grain",
            "description": "The highest quality leather with the complete grain layer intact. Made from the top layer of the hide, it develops the most beautiful patina over time.",
            "aging_behavior": "Develops rich, deep patina with unique character marks. Color deepens and becomes more lustrous. Natural scratches tell your story.",
            "durability_score": 10,
            "care_difficulty": "Medium",
            "characteristics": {
                "breathability": "Excellent",
                "water_resistance": "Moderate",
                "flexibility": "Improves with age",
                "texture": "Natural grain visible"
            },
            "patina_stages": {
                "new": "Fresh, uniform color with slight sheen",
                "3months": "Color begins to deepen, minor wear marks appear",
                "6months": "Noticeable color richness, creases develop character",
                "1year": "Deep, lustrous patina with personality",
                "3years": "Stunning aged appearance, highly individual"
            }
        },
        {
            "name": "Top-grain",
            "description": "High-quality leather with the top layer sanded and refinished. More uniform appearance than full-grain, still develops excellent patina.",
            "aging_behavior": "Consistent patina development. Color enriches uniformly. Maintains smooth finish while gaining character.",
            "durability_score": 8,
            "care_difficulty": "Easy",
            "characteristics": {
                "breathability": "Good",
                "water_resistance": "Good",
                "flexibility": "Consistent",
                "texture": "Smooth, uniform"
            },
            "patina_stages": {
                "new": "Smooth, even finish",
                "3months": "Slight color warming",
                "6months": "Enhanced depth and warmth",
                "1year": "Rich, even patina",
                "3years": "Beautiful aged character"
            }
        },
        {
            "name": "Nubuck",
            "description": "Top-grain leather buffed on the grain side to create a velvety surface. Requires more care but offers unique aesthetic.",
            "aging_behavior": "Develops subtle color variations and a softened nap. High-maintenance but stunning results.",
            "durability_score": 7,
            "care_difficulty": "High",
            "characteristics": {
                "breathability": "Excellent",
                "water_resistance": "Low (needs treatment)",
                "flexibility": "Very good",
                "texture": "Velvety, soft nap"
            },
            "patina_stages": {
                "new": "Soft, uniform nap",
                "3months": "Slight darkening in wear areas",
                "6months": "Developed character in texture",
                "1year": "Rich color variations",
                "3years": "Unique aged appearance"
            }
        },
        {
            "name": "Patent",
            "description": "Leather coated with lacquer for a glossy finish. Modern, formal aesthetic with minimal patina development.",
            "aging_behavior": "Maintains high gloss. Minimal patina but develops micro-cracking character over years.",
            "durability_score": 6,
            "care_difficulty": "Easy",
            "characteristics": {
                "breathability": "Low",
                "water_resistance": "Excellent",
                "flexibility": "Moderate",
                "texture": "High-gloss finish"
            },
            "patina_stages": {
                "new": "Mirror-like shine",
                "3months": "Maintained gloss",
                "6months": "Slight dulling in flex points",
                "1year": "Character micro-cracking",
                "3years": "Vintage shine with character"
            }
        }
    ]
    
    print("Seeding leather types...")
    for leather in leather_types:
        try:
            result = supabase.table("leather_types").insert(leather).execute()
            print(f"✓ Added: {leather['name']}")
        except Exception as e:
            print(f"✗ Error adding {leather['name']}: {str(e)}")


def seed_products():
    """Seed One8 Select products."""
    products = [
        {
            "name": "The Achiever Oxford",
            "category": "Oxford",
            "leather_type": "Full-grain",
            "colors": [
                {"name": "Tan", "hex": "#D2B48C"},
                {"name": "Cognac", "hex": "#9F4A23"},
                {"name": "Black", "hex": "#1C1C1C"}
            ],
            "price": 7999,
            "description": "Classic Oxford craftsmanship meets modern elegance. Full-grain leather that tells your success story through its developing patina.",
            "occasions": ["Business meetings", "Formal events", "Office wear", "Celebrations"],
            "image_url": "/products/achiever-oxford-tan.jpg"
        },
        {
            "name": "The Classic Brogue",
            "category": "Brogue",
            "leather_type": "Full-grain",
            "colors": [
                {"name": "Dark Brown", "hex": "#5C4033"},
                {"name": "Tan", "hex": "#D2B48C"},
                {"name": "Oxblood", "hex": "#800020"}
            ],
            "price": 8499,
            "description": "Timeless brogue detailing on premium full-grain leather. Each perforation is a mark of craftsmanship, aging into distinguished character.",
            "occasions": ["Smart casual", "Creative offices", "Networking events", "Weddings"],
            "image_url": "/products/classic-brogue-brown.jpg"
        },
        {
            "name": "The Derby Elegance",
            "category": "Derby",
            "leather_type": "Top-grain",
            "colors": [
                {"name": "Black", "hex": "#1C1C1C"},
                {"name": "Brown", "hex": "#654321"}
            ],
            "price": 6999,
            "description": "Versatile Derby styling in premium top-grain leather. Develops consistent, beautiful patina with everyday wear.",
            "occasions": ["Daily wear", "Business casual", "Dinners", "Travel"],
            "image_url": "/products/derby-elegance-black.jpg"
        },
        {
            "name": "The Monk Strap Statement",
            "category": "Monk",
            "leather_type": "Full-grain",
            "colors": [
                {"name": "Cognac", "hex": "#9F4A23"},
                {"name": "Dark Brown", "hex": "#5C4033"}
            ],
            "price": 9499,
            "description": "Bold monk strap design in full-grain leather. The buckle and strap contrast creates dynamic aging patterns.",
            "occasions": ["Statement events", "Fashion-forward settings", "Cocktails", "Art openings"],
            "image_url": "/products/monk-strap-cognac.jpg"
        },
        {
            "name": "The Nubuck Casual",
            "category": "Casual",
            "leather_type": "Nubuck",
            "colors": [
                {"name": "Sand", "hex": "#C2B280"},
                {"name": "Navy", "hex": "#1C2A3A"}
            ],
            "price": 7499,
            "description": "Sophisticated casual design in soft nubuck. Requires care but rewards with unique aging character.",
            "occasions": ["Weekend outings", "Casual Fridays", "Brunch", "Smart casual events"],
            "image_url": "/products/nubuck-casual-sand.jpg"
        },
        {
            "name": "The Patent Dress",
            "category": "Oxford",
            "leather_type": "Patent",
            "colors": [
                {"name": "Black", "hex": "#000000"}
            ],
            "price": 6499,
            "description": "Ultra-formal patent leather oxford. Mirror shine that develops vintage character over time.",
            "occasions": ["Black tie events", "Galas", "Weddings", "Award ceremonies"],
            "image_url": "/products/patent-dress-black.jpg"
        }
    ]
    
    print("\nSeeding products...")
    for product in products:
        try:
            result = supabase.table("products").insert(product).execute()
            print(f"✓ Added: {product['name']}")
        except Exception as e:
            print(f"✗ Error adding {product['name']}: {str(e)}")


def seed_patina_stages():
    """Seed patina progression data for visual timeline."""
    patina_data = [
        # Full-grain Tan
        {
            "leather_type": "Full-grain",
            "color": "Tan",
            "stage": "new",
            "months": 0,
            "description": "Fresh tan leather with slight sheen. Uniform color throughout.",
            "color_shift": {"hue": 0, "saturation": 100, "brightness": 100, "sepia": 0, "contrast": 100}
        },
        {
            "leather_type": "Full-grain",
            "color": "Tan",
            "stage": "3months",
            "months": 3,
            "description": "Color deepening begins. Minor creases develop character. Slight darkening in flex points.",
            "color_shift": {"hue": 10, "saturation": 110, "brightness": 95, "sepia": 5, "contrast": 105}
        },
        {
            "leather_type": "Full-grain",
            "color": "Tan",
            "stage": "6months",
            "months": 6,
            "description": "Noticeable warmth and depth. Creases tell your movement story. Rich golden undertones emerge.",
            "color_shift": {"hue": 15, "saturation": 120, "brightness": 90, "sepia": 10, "contrast": 110}
        },
        {
            "leather_type": "Full-grain",
            "color": "Tan",
            "stage": "1year",
            "months": 12,
            "description": "Deep, lustrous patina achieved. Each mark adds personality. Color is rich honey-cognac.",
            "color_shift": {"hue": 20, "saturation": 130, "brightness": 85, "sepia": 15, "contrast": 115}
        },
        {
            "leather_type": "Full-grain",
            "color": "Tan",
            "stage": "3years",
            "months": 36,
            "description": "Stunning aged appearance. No two shoes alike. Deep amber with natural highlights. Museum-worthy patina.",
            "color_shift": {"hue": 25, "saturation": 140, "brightness": 80, "sepia": 20, "contrast": 120}
        },
        
        # Full-grain Cognac
        {
            "leather_type": "Full-grain",
            "color": "Cognac",
            "stage": "new",
            "months": 0,
            "description": "Rich cognac tone. Even finish with premium sheen.",
            "color_shift": {"hue": 0, "saturation": 100, "brightness": 100, "sepia": 0, "contrast": 100}
        },
        {
            "leather_type": "Full-grain",
            "color": "Cognac",
            "stage": "3months",
            "months": 3,
            "description": "Deeper reddish undertones emerging. Beautiful color complexity.",
            "color_shift": {"hue": 5, "saturation": 115, "brightness": 95, "sepia": 8, "contrast": 108}
        },
        {
            "leather_type": "Full-grain",
            "color": "Cognac",
            "stage": "6months",
            "months": 6,
            "description": "Dark cherry highlights in wear areas. Stunning depth achieved.",
            "color_shift": {"hue": 10, "saturation": 125, "brightness": 90, "sepia": 12, "contrast": 115}
        },
        {
            "leather_type": "Full-grain",
            "color": "Cognac",
            "stage": "1year",
            "months": 12,
            "description": "Rich mahogany patina. Prestigious appearance. Color sings with character.",
            "color_shift": {"hue": 15, "saturation": 135, "brightness": 85, "sepia": 18, "contrast": 120}
        },
        {
            "leather_type": "Full-grain",
            "color": "Cognac",
            "stage": "3years",
            "months": 36,
            "description": "Legendary aged cognac. Dark burgundy depths with warm highlights. Heirloom quality.",
            "color_shift": {"hue": 20, "saturation": 145, "brightness": 75, "sepia": 25, "contrast": 130}
        },
        
        # Full-grain Black
        {
            "leather_type": "Full-grain",
            "color": "Black",
            "stage": "new",
            "months": 0,
            "description": "Deep black with subtle sheen. Classic formal elegance.",
            "color_shift": {"hue": 0, "saturation": 100, "brightness": 100, "sepia": 0, "contrast": 100}
        },
        {
            "leather_type": "Full-grain",
            "color": "Black",
            "stage": "3months",
            "months": 3,
            "description": "Slight burnishing in wear areas. Character developing subtly.",
            "color_shift": {"hue": 0, "saturation": 105, "brightness": 98, "sepia": 2, "contrast": 105}
        },
        {
            "leather_type": "Full-grain",
            "color": "Black",
            "stage": "6months",
            "months": 6,
            "description": "Grey undertones in flex points. Distinguished aging pattern.",
            "color_shift": {"hue": 0, "saturation": 110, "brightness": 95, "sepia": 5, "contrast": 110}
        },
        {
            "leather_type": "Full-grain",
            "color": "Black",
            "stage": "1year",
            "months": 12,
            "description": "Rich charcoal patina. Vintage sophistication achieved.",
            "color_shift": {"hue": 0, "saturation": 115, "brightness": 90, "sepia": 8, "contrast": 115}
        },
        {
            "leather_type": "Full-grain",
            "color": "Black",
            "stage": "3years",
            "months": 36,
            "description": "Timeless aged black. Warm grey highlights. Executive presence.",
            "color_shift": {"hue": 0, "saturation": 120, "brightness": 85, "sepia": 12, "contrast": 120}
        }
    ]
    
    print("\nSeeding patina stages...")
    for stage in patina_data:
        try:
            result = supabase.table("patina_stages").insert(stage).execute()
            print(f"✓ Added: {stage['leather_type']} {stage['color']} - {stage['stage']}")
        except Exception as e:
            print(f"✗ Error: {str(e)}")


def seed_city_climate():
    """Seed city climate data."""
    cities = [
        {
            "city": "Mumbai",
            "state": "Maharashtra",
            "climate_type": "Humid",
            "avg_humidity": 75,
            "monsoon_months": ["June", "July", "August", "September"],
            "winter_months": ["December", "January", "February"],
            "summer_months": ["March", "April", "May"]
        },
        {
            "city": "Delhi",
            "state": "Delhi",
            "climate_type": "Dry",
            "avg_humidity": 55,
            "monsoon_months": ["July", "August", "September"],
            "winter_months": ["November", "December", "January", "February"],
            "summer_months": ["April", "May", "June"]
        },
        {
            "city": "Bangalore",
            "state": "Karnataka",
            "climate_type": "Moderate",
            "avg_humidity": 65,
            "monsoon_months": ["June", "July", "August", "September", "October"],
            "winter_months": ["December", "January"],
            "summer_months": ["March", "April", "May"]
        },
        {
            "city": "Chennai",
            "state": "Tamil Nadu",
            "climate_type": "Humid",
            "avg_humidity": 78,
            "monsoon_months": ["October", "November", "December"],
            "winter_months": ["January", "February"],
            "summer_months": ["March", "April", "May", "June"]
        },
        {
            "city": "Hyderabad",
            "state": "Telangana",
            "climate_type": "Moderate",
            "avg_humidity": 60,
            "monsoon_months": ["June", "July", "August", "September"],
            "winter_months": ["December", "January"],
            "summer_months": ["March", "April", "May"]
        }
    ]
    
    print("\nSeeding city climate data...")
    for city in cities:
        try:
            result = supabase.table("city_climate").insert(city).execute()
            print(f"✓ Added: {city['city']}")
        except Exception as e:
            print(f"✗ Error: {str(e)}")


def main():
    """Main seeding function."""
    print("🌱 One8 Patina Lab - Database Seeding")
    print("=" * 50)
    
    print("\n📋 Step 1: Create tables in Supabase dashboard first")
    create_tables()
    
    input("\nPress Enter after creating tables in Supabase dashboard...")
    
    print("\n📦 Step 2: Seeding data...")
    seed_leather_types()
    seed_products()
    seed_patina_stages()
    seed_city_climate()
    
    print("\n" + "=" * 50)
    print("✨ Seeding complete!")
    print("\nNext steps:")
    print("1. Start backend: uvicorn main:app --reload")
    print("2. Setup frontend: cd frontend && npm install && npm run dev")
    print("3. Visit: http://localhost:3000")


if __name__ == "__main__":
    main()
