"""Meal planner and grocery service."""

from datetime import date
from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.meal import GroceryList, GroceryListItem, MealPlan, MealPlanItem, PantryItem
from app.models.user import User
from app.schemas.meal import (
    GroceryListCreate,
    GroceryListUpdate,
    MealPlanCreate,
    MealPlanItemCreate,
    MealPlanUpdate,
    PantryItemCreate,
)


def create_meal_plan(db: Session, user: User, data: MealPlanCreate) -> MealPlan:
    plan = MealPlan(
        user_id=user.id,
        name=data.name,
        start_date=data.start_date,
        end_date=data.end_date,
        is_public=data.is_public,
    )
    db.add(plan)
    db.flush()
    for item in data.items:
        db.add(MealPlanItem(
            plan_id=plan.id,
            recipe_id=item.recipe_id,
            meal_type=item.meal_type,
            date=item.date,
            servings=item.servings,
            notes=item.notes,
        ))
    db.commit()
    db.refresh(plan)
    return plan


def list_meal_plans(db: Session, user: User, skip: int = 0, limit: int = 20):
    return (
        db.query(MealPlan)
        .filter(MealPlan.user_id == user.id, MealPlan.is_deleted == False)  # noqa: E712
        .order_by(MealPlan.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_meal_plan(db: Session, plan_id: UUID, user: User) -> Optional[MealPlan]:
    return (
        db.query(MealPlan)
        .filter(MealPlan.id == plan_id, MealPlan.user_id == user.id, MealPlan.is_deleted == False)  # noqa: E712
        .first()
    )


def update_meal_plan(db: Session, plan: MealPlan, data: MealPlanUpdate) -> MealPlan:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(plan, field, value)
    db.commit()
    db.refresh(plan)
    return plan


def delete_meal_plan(db: Session, plan: MealPlan) -> None:
    db.delete(plan)
    db.commit()


def create_grocery_list(db: Session, user: User, data: GroceryListCreate):
    gl = GroceryList(user_id=user.id, name=data.name, source=data.source, source_id=data.source_id)
    db.add(gl)
    db.flush()
    for item in data.items:
        db.add(GroceryListItem(
            list_id=gl.id,
            item_name=item.item_name,
            quantity=item.quantity,
            unit=item.unit,
            category=item.category,
            is_purchased=item.is_purchased,
            sort_order=item.sort_order,
        ))
    db.commit()
    db.refresh(gl)
    return gl


def list_grocery_lists(db: Session, user: User, skip: int = 0, limit: int = 20):
    return (
        db.query(GroceryList)
        .filter(GroceryList.user_id == user.id, GroceryList.is_deleted == False)  # noqa: E712
        .order_by(GroceryList.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def toggle_grocery_item(db: Session, item_id: UUID, user: User):
    item = (
        db.query(GroceryListItem)
        .join(GroceryList, GroceryListItem.list_id == GroceryList.id)
        .filter(GroceryListItem.id == item_id, GroceryList.user_id == user.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Grocery item not found")
    item.is_purchased = not item.is_purchased
    db.commit()
    db.refresh(item)
    return item


def add_pantry_item(db: Session, user: User, data: PantryItemCreate) -> PantryItem:
    existing = (
        db.query(PantryItem)
        .filter(PantryItem.user_id == user.id, PantryItem.item_name == data.item_name)
        .first()
    )
    if existing:
        existing.quantity = data.quantity
        existing.unit = data.unit
        existing.category = data.category
        existing.expiry_date = data.expiry_date
        db.commit()
        db.refresh(existing)
        return existing
    item = PantryItem(
        user_id=user.id,
        item_name=data.item_name,
        quantity=data.quantity,
        unit=data.unit,
        category=data.category,
        expiry_date=data.expiry_date,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def list_pantry(db: Session, user: User):
    return db.query(PantryItem).filter(PantryItem.user_id == user.id).all()
