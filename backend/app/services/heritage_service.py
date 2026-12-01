"""Heritage Recipe Vault service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.heritage import HeritageMedia, HeritageRecipe
from app.models.user import User
from app.schemas.heritage import HeritageRecipeCreate, HeritageRecipeUpdate


def create_heritage_recipe(db: Session, contributor: User, data: HeritageRecipeCreate) -> HeritageRecipe:
    recipe = HeritageRecipe(
        contributor_id=contributor.id,
        title=data.title,
        region=data.region,
        original_language=data.original_language,
        translated_title=data.translated_title,
        story=data.story,
        original_measurements=data.original_measurements,
        standardized_measurements=data.standardized_measurements,
        ingredients=data.ingredients,
        instructions=data.instructions,
        occasion=data.occasion,
        is_public=data.is_public,
    )
    db.add(recipe)
    db.flush()
    for m in data.media:
        db.add(HeritageMedia(
            recipe_id=recipe.id,
            media_type=m.media_type,
            file_url=m.file_url,
            sort_order=m.sort_order,
        ))
    db.commit()
    db.refresh(recipe)
    return recipe


def list_heritage_recipes(db: Session, skip: int = 0, limit: int = 20, public_only: bool = True):
    q = db.query(HeritageRecipe)
    if public_only:
        q = q.filter(HeritageRecipe.is_public == True, HeritageRecipe.is_deleted == False)  # noqa: E712
    else:
        q = q.filter(HeritageRecipe.is_deleted == False)
    return q.order_by(HeritageRecipe.created_at.desc()).offset(skip).limit(limit).all()


def get_heritage_recipe(db: Session, recipe_id: UUID) -> Optional[HeritageRecipe]:
    return db.query(HeritageRecipe).filter(HeritageRecipe.id == recipe_id, HeritageRecipe.is_deleted == False).first()  # noqa: E712


def update_heritage_recipe(db: Session, recipe: HeritageRecipe, data: HeritageRecipeUpdate) -> HeritageRecipe:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(recipe, field, value)
    db.commit()
    db.refresh(recipe)
    return recipe


def delete_heritage_recipe(db: Session, recipe: HeritageRecipe) -> None:
    db.delete(recipe)
    db.commit()
