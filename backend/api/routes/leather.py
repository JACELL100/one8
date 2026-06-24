"""Leather encyclopedia endpoints."""

from fastapi import APIRouter, HTTPException
from typing import List, Dict
from api.services.supabase_client import get_all_leather_types, get_leather_type_by_name, get_patina_stages

router = APIRouter(prefix="/api/leather", tags=["leather"])


@router.get("/types", response_model=List[Dict])
async def list_leather_types():
    """Get all leather types with their properties."""
    try:
        leather_types = await get_all_leather_types()
        return leather_types
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/types/{name}", response_model=Dict)
async def get_leather_type_detail(name: str):
    """Get detailed information about a specific leather type."""
    try:
        leather_type = await get_leather_type_by_name(name)
        if not leather_type:
            raise HTTPException(status_code=404, detail=f"Leather type '{name}' not found")
        
        # Get patina examples for this leather type
        patina_examples = await get_patina_stages(leather_type=name)
        leather_type["patina_examples"] = patina_examples
        
        return leather_type
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/compare", response_model=Dict)
async def compare_leather_types(types: str):
    """Compare multiple leather types side by side.
    
    Args:
        types: Comma-separated leather type names (e.g., "Full-grain,Top-grain")
    """
    try:
        type_names = [t.strip() for t in types.split(",")]
        
        if len(type_names) < 2:
            raise HTTPException(status_code=400, detail="Provide at least 2 leather types to compare")
        
        comparisons = []
        for type_name in type_names:
            leather = await get_leather_type_by_name(type_name)
            if leather:
                comparisons.append(leather)
        
        if not comparisons:
            raise HTTPException(status_code=404, detail="No valid leather types found")
        
        return {
            "comparison_count": len(comparisons),
            "leather_types": comparisons
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
