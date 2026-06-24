"""Product endpoints."""

from fastapi import APIRouter, HTTPException
from typing import List, Dict
from api.services.supabase_client import get_all_products, get_product_by_id, get_patina_stages

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("/", response_model=List[Dict])
async def list_products():
    """Get all One8 Select products."""
    try:
        products = await get_all_products()
        return products
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{product_id}", response_model=Dict)
async def get_product(product_id: str):
    """Get a single product by ID with patina stage data."""
    try:
        product = await get_product_by_id(product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        
        # Enrich with patina data
        patina_data = await get_patina_stages(
            leather_type=product.get("leather_type"),
            color=product.get("colors", [{}])[0].get("name") if product.get("colors") else None
        )
        
        product["patina_stages"] = patina_data
        return product
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{product_id}/patina", response_model=List[Dict])
async def get_product_patina_timeline(product_id: str):
    """Get patina timeline for a specific product."""
    try:
        product = await get_product_by_id(product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        
        leather_type = product.get("leather_type")
        # Get patina for first color (or all colors if needed)
        colors = product.get("colors", [])
        
        if not colors:
            raise HTTPException(status_code=400, detail="Product has no color variants")
        
        patina_data = await get_patina_stages(
            leather_type=leather_type,
            color=colors[0].get("name")
        )
        
        return patina_data
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
