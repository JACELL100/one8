"""Groq AI client for leather care recommendations and Q&A."""

import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("Missing GROQ_API_KEY in .env file")

client = Groq(api_key=GROQ_API_KEY)


async def generate_care_plan(
    city: str,
    climate_type: str,
    product_name: str,
    leather_type: str,
    current_season: str,
    humidity: int
) -> dict:
    """Generate a personalized leather care plan using Groq LLM."""
    
    prompt = f"""You are an expert leather care consultant for One8 Select premium footwear.

Generate a detailed, personalized leather care plan with the following context:

**Product**: {product_name}
**Leather Type**: {leather_type}
**Location**: {city}
**Climate**: {climate_type}
**Current Season**: {current_season}
**Avg Humidity**: {humidity}%

Provide:
1. **Immediate Actions** (this week)
2. **Monthly Routine** (regular maintenance)
3. **Seasonal Precautions** (climate-specific warnings)
4. **Products Recommended** (specific items like conditioner, waterproofing spray)

Format as JSON with keys: immediate_actions (array), monthly_routine (array), seasonal_precautions (array), recommended_products (array).
Each array item should have "title" and "description" fields.

Keep it practical, premium-sounding, and tailored to the climate."""

    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": "You are a luxury leather goods care expert. Provide premium, detailed advice."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.7,
            max_tokens=1500,
            response_format={"type": "json_object"}
        )
        
        import json
        care_plan = json.loads(completion.choices[0].message.content)
        return care_plan
        
    except Exception as e:
        # Fallback response if API fails
        return {
            "immediate_actions": [
                {
                    "title": "Clean and Condition",
                    "description": f"Wipe your {leather_type} shoes with a soft cloth and apply leather conditioner."
                }
            ],
            "monthly_routine": [
                {
                    "title": "Deep Conditioning",
                    "description": "Apply quality leather conditioner once a month to maintain suppleness."
                }
            ],
            "seasonal_precautions": [
                {
                    "title": f"{current_season} Care",
                    "description": f"Protect against {climate_type} conditions with appropriate waterproofing."
                }
            ],
            "recommended_products": [
                {
                    "title": "Premium Leather Conditioner",
                    "description": "Natural oils and waxes to nourish the leather."
                }
            ],
            "error": str(e)
        }


async def answer_leather_question(question: str, context: str = "") -> str:
    """Answer leather-related questions using Groq LLM."""
    
    system_prompt = """You are an expert in premium leather craftsmanship, specifically for One8 Select footwear. 
You have deep knowledge about:
- Different leather types (Full-grain, Top-grain, Nubuck, Suede, Patent)
- Leather aging and patina development
- Care and maintenance
- Quality indicators
- How premium leather differs from synthetic alternatives

Provide clear, confident answers that highlight the value of premium leather."""

    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Context: {context}\n\nQuestion: {question}"}
            ],
            temperature=0.8,
            max_tokens=800
        )
        
        return completion.choices[0].message.content
        
    except Exception as e:
        return f"I apologize, but I'm unable to process your question right now. Please try again. Error: {str(e)}"


async def analyze_patina_stage(
    leather_type: str,
    age_months: int,
    care_level: str = "regular"
) -> dict:
    """Generate a description of expected patina at a given age."""
    
    prompt = f"""Describe the patina development of {leather_type} leather after {age_months} months with {care_level} care.

Include:
1. Color changes
2. Texture evolution
3. Character marks
4. Sheen/finish
5. Overall aesthetic appeal

Respond in JSON format with keys: color_description, texture, character, sheen, appeal_score (1-10)."""

    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": "You are a leather aging expert. Describe patina development poetically yet accurately."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.7,
            max_tokens=500,
            response_format={"type": "json_object"}
        )
        
        import json
        return json.loads(completion.choices[0].message.content)
        
    except Exception as e:
        return {
            "color_description": "Deepened and enriched",
            "texture": "Softer with natural character",
            "character": "Unique wear patterns developing",
            "sheen": "Natural, warm luster",
            "appeal_score": 8,
            "error": str(e)
        }
