"""Meal planner and grocery schemas."""

from datetime import date
from typing import List, Optional
from uuid import UUID
from decimal import Decimal

from pydantic import BaseModel, Field


class MealPlanItemBase(BaseModel):
    recipe_id: Optional[UUID] = None
    meal_type: str = Field(max_length=40)
    date: date
    servings: int = Field(default=1, ge=1)
    notes: Optional[str] = None


class MealPlanItemCreate(MealPlanItemBase):
    pass


class MealPlanItemOut(MealPlanItemBase):
    id: str
    plan_id: str

    class Config:
        from_attributes = True


class MealPlanBase(BaseModel):
    name: str = Field(max_length=200)
    start_date: date
    end_date: date
    is_public: bool = False


class MealPlanCreate(MealPlanBase):
    items: List[MealPlanItemCreate] = []


class MealPlanUpdate(BaseModel):
    name: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    is_public: Optional[bool] = None


class MealPlanOut(BaseModel):
    id: str
    user_id: str
    name: str
    start_date: date
    end_date: date
    is_ai_generated: bool
    is_public: bool
    items: List[MealPlanItemOut] = []
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


class GroceryListItemBase(BaseModel):
    item_name: str = Field(max_length=200)
    quantity: Optional[Decimal] = None
    unit: Optional[str] = Field(default=None, max_length=40)
    category: Optional[str] = None
    is_purchased: bool = False
    sort_order: int = 0


class GroceryListItemCreate(GroceryListItemBase):
    pass


class GroceryListItemOut(GroceryListItemBase):
    id: str
    list_id: str

    class Config:
        from_attributes = True


class GroceryListBase(BaseModel):
    name: str = Field(max_length=200)
    source: str = Field(default="manual", max_length=40)
    source_id: Optional[UUID] = None


class GroceryListCreate(GroceryListBase):
    items: List[GroceryListItemCreate] = []


class GroceryListUpdate(BaseModel):
    name: Optional[str] = None
    is_completed: Optional[bool] = None


class GroceryListOut(BaseModel):
    id: str
    user_id: str
    name: str
    source: str
    source_id: Optional[UUID]
    is_completed: bool
    items: List[GroceryListItemOut] = []
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


class PantryItemBase(BaseModel):
    item_name: str = Field(max_length=200)
    quantity: Optional[Decimal] = None
    unit: Optional[str] = Field(default=None, max_length=40)
    category: Optional[str] = None
    expiry_date: Optional[date] = None


class PantryItemCreate(PantryItemBase):
    pass


class PantryItemOut(PantryItemBase):
    id: str
    user_id: str

    class Config:
        from_attributes = True
