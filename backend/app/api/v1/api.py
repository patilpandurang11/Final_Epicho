"""API v1 router assembly."""

from fastapi import APIRouter

from app.api.v1.endpoints import (
    admin,
    ai,
    auth,
    blogs,
    business,
    consultations,
    heritage,
    meal,
    notifications,
    rankings,
    recipes,
    restaurants,
    social,
    subscriptions,
    users,
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(social.router, tags=["social"])
api_router.include_router(recipes.router, prefix="/recipes", tags=["recipes"])
api_router.include_router(blogs.router, prefix="/blogs", tags=["blogs"])
api_router.include_router(ai.router, prefix="/ai-kitchen", tags=["ai-kitchen"])
api_router.include_router(meal.router, prefix="/meal", tags=["meal-planner"])
api_router.include_router(heritage.router, prefix="/heritage", tags=["heritage"])
api_router.include_router(business.router, prefix="/business", tags=["business"])
api_router.include_router(restaurants.router, prefix="/restaurants", tags=["restaurants"])
api_router.include_router(rankings.router, prefix="/rankings", tags=["rankings"])
api_router.include_router(consultations.router, prefix="/consultations", tags=["consultations"])
api_router.include_router(subscriptions.router, prefix="/subscriptions", tags=["subscriptions"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["notifications"])
api_router.include_router(admin.router, prefix="/admin", tags=["admin"])
