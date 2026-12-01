"""Heritage Recipe Vault endpoints."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.core.dependencies import get_current_user, get_optional_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.heritage import HeritageRecipeCreate, HeritageRecipeOut, HeritageRecipeUpdate
from app.services.heritage_service import (
    create_heritage_recipe,
    delete_heritage_recipe,
    get_heritage_recipe,
    list_heritage_recipes,
    update_heritage_recipe,
)
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/", response_model=List[HeritageRecipeOut])
def list_heritage(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    return list_heritage_recipes(db, skip=skip, limit=limit, public_only=True)


@router.post("/", response_model=HeritageRecipeOut, status_code=status.HTTP_201_CREATED)
def create_heritage(
    data: HeritageRecipeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_heritage_recipe(db, current_user, data)


@router.get("/{recipe_id}", response_model=HeritageRecipeOut)
def get_heritage(
    recipe_id: UUID,
    db: Session = Depends(get_db),
):
    recipe = get_heritage_recipe(db, recipe_id)
    if not recipe:
        raise HTTPException(status_code=404, detail="Heritage recipe not found")
    return recipe


@router.patch("/{recipe_id}", response_model=HeritageRecipeOut)
def update_heritage(
    recipe_id: UUID,
    data: HeritageRecipeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    recipe = get_heritage_recipe(db, recipe_id)
    if not recipe or recipe.contributor_id != current_user.id:
        raise HTTPException(status_code=404, detail="Heritage recipe not found")
    return update_heritage_recipe(db, recipe, data)


@router.delete("/{recipe_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_heritage(
    recipe_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    recipe = get_heritage_recipe(db, recipe_id)
    if not recipe or recipe.contributor_id != current_user.id:
        raise HTTPException(status_code=404, detail="Heritage recipe not found")
    delete_heritage_recipe(db, recipe)
    return None
