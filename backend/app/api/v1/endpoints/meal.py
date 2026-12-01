"""Meal planner and grocery endpoints."""

from datetime import date
from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.core.dependencies import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.meal import (
    GroceryListCreate,
    GroceryListItemOut,
    GroceryListOut,
    GroceryListUpdate,
    MealPlanCreate,
    MealPlanItemCreate,
    MealPlanItemOut,
    MealPlanOut,
    MealPlanUpdate,
    PantryItemCreate,
    PantryItemOut,
)
from app.services.meal_service import (
    add_pantry_item,
    create_grocery_list,
    create_meal_plan,
    delete_meal_plan,
    get_meal_plan,
    list_grocery_lists,
    list_meal_plans,
    list_pantry,
    toggle_grocery_item,
    update_meal_plan,
)
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/plans", response_model=MealPlanOut, status_code=status.HTTP_201_CREATED)
def create_plan(
    data: MealPlanCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_meal_plan(db, current_user, data)


@router.get("/plans", response_model=List[MealPlanOut])
def list_plans(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_meal_plans(db, current_user, skip=skip, limit=limit)


@router.get("/plans/{plan_id}", response_model=MealPlanOut)
def get_plan(
    plan_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = get_meal_plan(db, plan_id, current_user)
    if not plan:
        raise HTTPException(status_code=404, detail="Meal plan not found")
    return plan


@router.patch("/plans/{plan_id}", response_model=MealPlanOut)
def update_plan(
    plan_id: UUID,
    data: MealPlanUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = get_meal_plan(db, plan_id, current_user)
    if not plan:
        raise HTTPException(status_code=404, detail="Meal plan not found")
    return update_meal_plan(db, plan, data)


@router.delete("/plans/{plan_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_plan(
    plan_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = get_meal_plan(db, plan_id, current_user)
    if not plan:
        raise HTTPException(status_code=404, detail="Meal plan not found")
    delete_meal_plan(db, plan)
    return None


@router.post("/plans/{plan_id}/items", response_model=MealPlanItemOut, status_code=status.HTTP_201_CREATED)
def add_plan_item(
    plan_id: UUID,
    data: MealPlanItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    plan = get_meal_plan(db, plan_id, current_user)
    if not plan:
        raise HTTPException(status_code=404, detail="Meal plan not found")
    from app.models.meal import MealPlanItem
    item = MealPlanItem(
        plan_id=plan.id,
        recipe_id=data.recipe_id,
        meal_type=data.meal_type,
        date=data.date,
        servings=data.servings,
        notes=data.notes,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.post("/grocery-lists", response_model=GroceryListOut, status_code=status.HTTP_201_CREATED)
def create_grocery_list_endpoint(
    data: GroceryListCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_grocery_list(db, current_user, data)


@router.get("/grocery-lists", response_model=List[GroceryListOut])
def list_grocery_lists_endpoint(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_grocery_lists(db, current_user, skip=skip, limit=limit)


@router.patch("/grocery-items/{item_id}", response_model=GroceryListItemOut)
def toggle_grocery_item_endpoint(
    item_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return toggle_grocery_item(db, item_id, current_user)


@router.post("/pantry", response_model=PantryItemOut, status_code=status.HTTP_201_CREATED)
def add_pantry_endpoint(
    data: PantryItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return add_pantry_item(db, current_user, data)


@router.get("/pantry", response_model=List[PantryItemOut])
def list_pantry_endpoint(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_pantry(db, current_user)
