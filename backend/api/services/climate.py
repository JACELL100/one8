"""Climate data service for Indian cities."""

from datetime import datetime
from typing import Dict, List

# Comprehensive climate data for major Indian cities
CITY_CLIMATE_DATA = {
    "mumbai": {
        "city": "Mumbai",
        "state": "Maharashtra",
        "climate_type": "Humid",
        "avg_humidity": 75,
        "monsoon_months": ["June", "July", "August", "September"],
        "winter_months": ["December", "January", "February"],
        "summer_months": ["March", "April", "May"],
        "rainfall_mm": 2400,
        "care_priority": "Waterproofing & Mold Prevention"
    },
    "delhi": {
        "city": "Delhi",
        "state": "Delhi",
        "climate_type": "Dry",
        "avg_humidity": 55,
        "monsoon_months": ["July", "August", "September"],
        "winter_months": ["November", "December", "January", "February"],
        "summer_months": ["April", "May", "June"],
        "rainfall_mm": 800,
        "care_priority": "Conditioning & Dust Protection"
    },
    "bangalore": {
        "city": "Bangalore",
        "state": "Karnataka",
        "climate_type": "Moderate",
        "avg_humidity": 65,
        "monsoon_months": ["June", "July", "August", "September", "October"],
        "winter_months": ["December", "January"],
        "summer_months": ["March", "April", "May"],
        "rainfall_mm": 1000,
        "care_priority": "Regular Conditioning"
    },
    "chennai": {
        "city": "Chennai",
        "state": "Tamil Nadu",
        "climate_type": "Humid",
        "avg_humidity": 78,
        "monsoon_months": ["October", "November", "December"],
        "winter_months": ["January", "February"],
        "summer_months": ["March", "April", "May", "June"],
        "rainfall_mm": 1400,
        "care_priority": "Ventilation & Moisture Control"
    },
    "kolkata": {
        "city": "Kolkata",
        "state": "West Bengal",
        "climate_type": "Humid",
        "avg_humidity": 80,
        "monsoon_months": ["June", "July", "August", "September"],
        "winter_months": ["December", "January", "February"],
        "summer_months": ["March", "April", "May"],
        "rainfall_mm": 1600,
        "care_priority": "Mold Prevention & Drying"
    },
    "hyderabad": {
        "city": "Hyderabad",
        "state": "Telangana",
        "climate_type": "Moderate",
        "avg_humidity": 60,
        "monsoon_months": ["June", "July", "August", "September"],
        "winter_months": ["December", "January"],
        "summer_months": ["March", "April", "May"],
        "rainfall_mm": 800,
        "care_priority": "Balanced Care"
    },
    "pune": {
        "city": "Pune",
        "state": "Maharashtra",
        "climate_type": "Moderate",
        "avg_humidity": 60,
        "monsoon_months": ["June", "July", "August", "September"],
        "winter_months": ["November", "December", "January"],
        "summer_months": ["March", "April", "May"],
        "rainfall_mm": 722,
        "care_priority": "Regular Maintenance"
    },
    "ahmedabad": {
        "city": "Ahmedabad",
        "state": "Gujarat",
        "climate_type": "Dry",
        "avg_humidity": 52,
        "monsoon_months": ["July", "August", "September"],
        "winter_months": ["December", "January"],
        "summer_months": ["March", "April", "May", "June"],
        "rainfall_mm": 800,
        "care_priority": "Heavy Conditioning"
    },
    "jaipur": {
        "city": "Jaipur",
        "state": "Rajasthan",
        "climate_type": "Dry",
        "avg_humidity": 48,
        "monsoon_months": ["July", "August", "September"],
        "winter_months": ["December", "January", "February"],
        "summer_months": ["April", "May", "June"],
        "rainfall_mm": 650,
        "care_priority": "Intensive Conditioning & Dust Protection"
    },
    "lucknow": {
        "city": "Lucknow",
        "state": "Uttar Pradesh",
        "climate_type": "Moderate",
        "avg_humidity": 64,
        "monsoon_months": ["July", "August", "September"],
        "winter_months": ["November", "December", "January", "February"],
        "summer_months": ["April", "May", "June"],
        "rainfall_mm": 1000,
        "care_priority": "Seasonal Care"
    }
}


def get_city_climate(city: str) -> Dict:
    """Get climate data for a city."""
    city_key = city.lower().strip()
    return CITY_CLIMATE_DATA.get(city_key)


def get_all_cities() -> List[Dict]:
    """Get list of all available cities."""
    return list(CITY_CLIMATE_DATA.values())


def get_current_season(city: str) -> str:
    """Determine current season based on city and current month."""
    city_data = get_city_climate(city)
    if not city_data:
        return "Unknown"
    
    current_month = datetime.now().strftime("%B")
    
    if current_month in city_data["monsoon_months"]:
        return "Monsoon"
    elif current_month in city_data["winter_months"]:
        return "Winter"
    elif current_month in city_data["summer_months"]:
        return "Summer"
    else:
        return "Moderate"


def get_care_urgency(climate_type: str, season: str) -> str:
    """Determine care urgency based on climate and season."""
    if climate_type == "Humid" and season == "Monsoon":
        return "Critical"
    elif climate_type == "Dry" and season == "Summer":
        return "High"
    elif season == "Winter":
        return "Moderate"
    else:
        return "Routine"


def get_climate_specific_tips(climate_type: str, season: str) -> List[Dict]:
    """Get care tips specific to climate and season."""
    tips = {
        "Humid_Monsoon": [
            {
                "title": "Aggressive Waterproofing",
                "description": "Apply waterproofing spray every 2 weeks during monsoon",
                "frequency": "Bi-weekly",
                "urgency": "Critical"
            },
            {
                "title": "Immediate Drying",
                "description": "Stuff with newspaper and dry in ventilated area after exposure to rain",
                "frequency": "After every wear",
                "urgency": "Critical"
            },
            {
                "title": "Mold Inspection",
                "description": "Check for mold growth weekly, use anti-fungal spray",
                "frequency": "Weekly",
                "urgency": "High"
            }
        ],
        "Humid_Summer": [
            {
                "title": "Ventilation",
                "description": "Store in breathable bags, avoid closed plastic containers",
                "frequency": "Continuous",
                "urgency": "High"
            },
            {
                "title": "Light Conditioning",
                "description": "Apply conditioner monthly to prevent drying from AC exposure",
                "frequency": "Monthly",
                "urgency": "Moderate"
            }
        ],
        "Dry_Summer": [
            {
                "title": "Intensive Conditioning",
                "description": "Apply leather conditioner every 2 weeks to combat extreme dryness",
                "frequency": "Bi-weekly",
                "urgency": "Critical"
            },
            {
                "title": "Dust Protection",
                "description": "Store in dust bags when not in use",
                "frequency": "Daily",
                "urgency": "High"
            }
        ],
        "Dry_Winter": [
            {
                "title": "Regular Conditioning",
                "description": "Monthly conditioning to prevent cracking",
                "frequency": "Monthly",
                "urgency": "High"
            }
        ],
        "Moderate_All": [
            {
                "title": "Standard Care",
                "description": "Clean after every 3-4 wears, condition monthly",
                "frequency": "Regular",
                "urgency": "Routine"
            }
        ]
    }
    
    key = f"{climate_type}_{season}"
    return tips.get(key, tips["Moderate_All"])
