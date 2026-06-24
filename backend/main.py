"""One8 Patina Lab - FastAPI Backend Entry Point"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import products, care, leather, analytics

# Initialize FastAPI app
app = FastAPI(
    title="One8 Patina Lab API",
    description="The World's First Leather Aging & Lifecycle Intelligence Platform",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js dev server
        "http://localhost:3001",  # Alternative port
        "https://*.vercel.app",   # Vercel deployment
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include API routers
app.include_router(products.router)
app.include_router(care.router)
app.include_router(leather.router)
app.include_router(analytics.router)


@app.get("/")
async def root():
    """API root endpoint."""
    return {
        "name": "One8 Patina Lab API",
        "version": "1.0.0",
        "status": "operational",
        "message": "The World's First Leather Aging & Lifecycle Intelligence Platform",
        "docs": "/docs",
        "endpoints": {
            "products": "/api/products",
            "care": "/api/care",
            "leather": "/api/leather",
            "analytics": "/api/analytics"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "One8 Patina Lab"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
