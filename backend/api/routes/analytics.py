"""Business intelligence and analytics endpoints."""

from fastapi import APIRouter, HTTPException
from typing import Dict
from datetime import datetime, timedelta
import random

router = APIRouter(prefix="/api/analytics", tags=["analytics"])


@router.get("/overview", response_model=Dict)
async def get_analytics_overview():
    """Get high-level business metrics for Patina Lab impact."""
    try:
        # Mock data demonstrating business value
        # In production, these would come from actual tracking
        
        return {
            "conversion_metrics": {
                "baseline_conversion_rate": 2.3,
                "with_patina_lab": 4.7,
                "uplift_percentage": 104.3,
                "additional_sales": 1247,
                "revenue_impact_inr": 8750000
            },
            "engagement_metrics": {
                "avg_time_on_site_seconds": 342,
                "patina_lab_sessions": 8934,
                "care_plans_generated": 3421,
                "leather_encyclopedia_views": 12456,
                "repeat_visitor_rate": 43.2
            },
            "return_reduction": {
                "baseline_return_rate": 12.5,
                "with_patina_education": 4.8,
                "reduction_percentage": 61.6,
                "comment": "Customers understand exactly what they're getting"
            },
            "post_purchase_engagement": {
                "care_reminder_clicks": 2134,
                "seasonal_alert_opens": 5678,
                "community_patina_shares": 891,
                "nps_score": 74
            },
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/patina-interest", response_model=Dict)
async def get_patina_interest_data():
    """Get data on which products/leather types get the most patina timeline views."""
    try:
        # Mock engagement data
        return {
            "most_viewed_products": [
                {
                    "product_name": "The Achiever Oxford",
                    "leather_type": "Full-grain",
                    "views": 2341,
                    "avg_time_spent_seconds": 87,
                    "conversion_rate": 6.2
                },
                {
                    "product_name": "The Classic Brogue",
                    "leather_type": "Full-grain",
                    "views": 1876,
                    "avg_time_spent_seconds": 92,
                    "conversion_rate": 5.8
                },
                {
                    "product_name": "The Derby Elegance",
                    "leather_type": "Top-grain",
                    "views": 1432,
                    "avg_time_spent_seconds": 71,
                    "conversion_rate": 4.3
                },
                {
                    "product_name": "The Monk Strap",
                    "leather_type": "Full-grain",
                    "views": 1287,
                    "avg_time_spent_seconds": 95,
                    "conversion_rate": 7.1
                }
            ],
            "leather_type_interest": {
                "Full-grain": {
                    "total_views": 7234,
                    "avg_engagement": "Very High",
                    "premium_perception": 9.2
                },
                "Top-grain": {
                    "total_views": 3421,
                    "avg_engagement": "High",
                    "premium_perception": 7.8
                },
                "Nubuck": {
                    "total_views": 1876,
                    "avg_engagement": "Medium",
                    "premium_perception": 7.2
                }
            },
            "color_preferences": [
                {"color": "Tan", "patina_views": 3421, "sales_impact": "High"},
                {"color": "Cognac", "patina_views": 2987, "sales_impact": "Very High"},
                {"color": "Dark Brown", "patina_views": 2134, "sales_impact": "Medium"},
                {"color": "Black", "patina_views": 1543, "sales_impact": "Low"}
            ]
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/care-engagement", response_model=Dict)
async def get_care_engagement():
    """Get metrics on care plan usage and engagement."""
    try:
        # Mock care engagement data
        cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad"]
        
        city_data = []
        for city in cities:
            city_data.append({
                "city": city,
                "care_plans_generated": random.randint(300, 800),
                "avg_plan_follows_percentage": random.uniform(45, 75),
                "seasonal_alerts_enabled": random.randint(200, 600),
                "repeat_care_visits": random.randint(100, 400)
            })
        
        return {
            "total_care_plans": 3421,
            "active_care_followers": 1876,
            "seasonal_alert_subscribers": 2134,
            "city_breakdown": city_data,
            "most_requested_advice": [
                "Monsoon waterproofing",
                "Patina acceleration tips",
                "Mold prevention",
                "Conditioning frequency",
                "Storage during travel"
            ],
            "customer_satisfaction": {
                "care_plan_usefulness": 4.6,
                "climate_accuracy": 4.8,
                "recommendation_relevance": 4.5
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/ugc-potential", response_model=Dict)
async def get_ugc_metrics():
    """Get user-generated content potential and social sharing metrics."""
    try:
        return {
            "patina_journey_shares": {
                "instagram": 423,
                "facebook": 187,
                "twitter": 92,
                "whatsapp": 1234
            },
            "hashtag_performance": {
                "#One8PatinaJourney": 891,
                "#LeatherAging": 543,
                "#PremiumLeather": 432
            },
            "viral_potential_score": 8.3,
            "estimated_organic_reach": 47800,
            "influencer_interest": "High",
            "community_building": {
                "patina_showcase_submissions": 234,
                "care_tip_shares": 567,
                "before_after_posts": 189
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
