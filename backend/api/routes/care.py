"""Care recommendation endpoints."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Dict, Optional
from api.services.groq_client import generate_care_plan, answer_leather_question
from api.services.climate import get_city_climate, get_current_season, get_climate_specific_tips
from api.services.supabase_client import get_product_by_id, get_leather_type_by_name

router = APIRouter(prefix="/api/care", tags=["care"])


class CareRequest(BaseModel):
    city: str
    product_id: str


class QuestionRequest(BaseModel):
    question: str
    context: Optional[str] = ""


@router.post("/plan", response_model=Dict)
async def create_care_plan(request: CareRequest):
    """Generate personalized care plan based on city climate and product."""
    try:
        # Get climate data
        climate_data = get_city_climate(request.city)
        if not climate_data:
            raise HTTPException(
                status_code=404, 
                detail=f"Climate data not available for {request.city}. Available cities: Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad, Jaipur, Lucknow"
            )
        
        # Get product data
        product = await get_product_by_id(request.product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        
        # Get leather type info
        leather_info = await get_leather_type_by_name(product.get("leather_type"))
        
        # Determine current season
        current_season = get_current_season(request.city)
        
        # Get climate-specific tips
        climate_tips = get_climate_specific_tips(
            climate_data["climate_type"], 
            current_season
        )
        
        # Generate AI care plan
        ai_care_plan = await generate_care_plan(
            city=climate_data["city"],
            climate_type=climate_data["climate_type"],
            product_name=product.get("name"),
            leather_type=product.get("leather_type"),
            current_season=current_season,
            humidity=climate_data["avg_humidity"]
        )
        
        # Combine everything
        care_plan = {
            "location": {
                "city": climate_data["city"],
                "state": climate_data["state"],
                "climate_type": climate_data["climate_type"],
                "current_season": current_season,
                "humidity": climate_data["avg_humidity"],
                "care_priority": climate_data["care_priority"]
            },
            "product": {
                "name": product.get("name"),
                "leather_type": product.get("leather_type"),
                "care_difficulty": leather_info.get("care_difficulty") if leather_info else "Medium"
            },
            "ai_recommendations": ai_care_plan,
            "climate_specific_tips": climate_tips
        }
        
        return care_plan
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/ask", response_model=Dict)
async def ask_leather_question(request: QuestionRequest):
    """Ask any leather care question and get AI-powered answer."""
    try:
        answer = await answer_leather_question(
            question=request.question,
            context=request.context
        )
        
        return {
            "question": request.question,
            "answer": answer
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/cities", response_model=Dict)
async def get_available_cities():
    """Get list of all cities with climate data."""
    from api.services.climate import get_all_cities
    
    try:
        cities = get_all_cities()
        return {
            "count": len(cities),
            "cities": cities
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
