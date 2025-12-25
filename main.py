"""
House Price Prediction API
FastAPI application for predicting house prices using trained ML model
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import joblib
import numpy as np
import pandas as pd
from datetime import datetime

# Initialize FastAPI app
app = FastAPI(
    title="House Price Prediction API",
    description="API for predicting house prices based on various features",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins in development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
try:
    model = joblib.load('model.pkl')
    print("✅ Model loaded successfully!")
except Exception as e:
    print(f"⚠️ Warning: Could not load model - {e}")
    model = None

# Define input schema (13 features to match the trained model)
class HouseFeatures(BaseModel):
    bedrooms: float = Field(..., description="Number of bedrooms", example=3)
    bathrooms: float = Field(..., description="Number of bathrooms", example=2.5)
    sqft_living: int = Field(..., description="Living area in square feet", example=2000)
    sqft_lot: int = Field(..., description="Lot size in square feet", example=5000)
    floors: float = Field(..., description="Number of floors", example=2)
    waterfront: int = Field(..., description="Waterfront property (0 or 1)", example=0)
    view: int = Field(..., description="View rating (0-4)", example=0)
    condition: int = Field(..., description="Condition rating (1-5)", example=3)
    sqft_above: int = Field(..., description="Above ground square feet", example=1500)
    sqft_basement: int = Field(..., description="Basement square feet", example=500)
    yr_built: int = Field(..., description="Year built", example=1990)
    yr_renovated: int = Field(..., description="Year renovated (0 if never)", example=0)

    class Config:
        json_schema_extra = {
            "example": {
                "bedrooms": 3,
                "bathrooms": 2.5,
                "sqft_living": 2000,
                "sqft_lot": 5000,
                "floors": 2,
                "waterfront": 0,
                "view": 0,
                "condition": 3,
                "sqft_above": 1500,
                "sqft_basement": 500,
                "yr_built": 1990,
                "yr_renovated": 0
            }
        }

# Define output schema
class PredictionResponse(BaseModel):
    predicted_price: float = Field(..., description="Predicted house price in USD")
    formatted_price: str = Field(..., description="Formatted price string")
    model_used: str = Field(..., description="Model type used for prediction")
    confidence: str = Field(..., description="Prediction confidence level")

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "House Price Prediction API",
        "version": "1.0.0",
        "endpoints": {
            "predict": "/predict",
            "health": "/health",
            "docs": "/docs"
        }
    }



# Prediction endpoint
@app.post("/predict", response_model=PredictionResponse)
async def predict_price(house: HouseFeatures):
    """
    Predict house price based on input features
    
    Returns:
        PredictionResponse: Predicted price and metadata
    """
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        # Create feature array in the exact order the model expects
        # Order: bedrooms, bathrooms, sqft_living, sqft_lot, floors, 
        #        waterfront, view, condition, sqft_above, sqft_basement,
        #        yr_built, yr_renovated
        features = [
            house.bedrooms,
            house.bathrooms,
            house.sqft_living,
            house.sqft_lot,
            house.floors,
            house.waterfront,
            house.view,
            house.condition,
            house.sqft_above,
            house.sqft_basement,
            house.yr_built,
            house.yr_renovated
        ]
        
        # Convert to numpy array and reshape for prediction
        features_array = np.array(features).reshape(1, -1)
        
        # Make prediction
        prediction = model.predict(features_array)[0]
        
        # Ensure prediction is positive
        prediction = max(0, prediction)
        
        # Determine confidence based on house features
        confidence = "high" if house.condition >= 3 and house.sqft_living > 1000 else "medium"
        
        return PredictionResponse(
            predicted_price=float(prediction),
            formatted_price=f"${prediction:,.2f}",
            model_used=type(model).__name__,
            confidence=confidence
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")




if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting House Price Prediction API...")
    print("📖 API Documentation: http://127.0.0.1:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
