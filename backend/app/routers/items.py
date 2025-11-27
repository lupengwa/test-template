"""CRUD endpoints for items."""
import os
from typing import List
from fastapi import APIRouter, HTTPException, status

from ..models.models import Item, ItemCreate, ItemUpdate
from ..db.csv_repository import CSVRepository

router = APIRouter()

# Initialize repository
DATA_DIR = os.getenv("DATA_DIR", "./data")
ITEMS_FILE = os.path.join(DATA_DIR, "items.csv")
FIELDNAMES = ["id", "name", "description", "price", "created_at"]

items_repo = CSVRepository(ITEMS_FILE, FIELDNAMES)


@router.post("", response_model=Item, status_code=status.HTTP_201_CREATED)
def create_item(item: ItemCreate):
    """Create a new item.
    
    Args:
        item: Item data for creation
        
    Returns:
        The created item with ID and timestamp
    """
    item_dict = item.model_dump()
    created_item = items_repo.create(item_dict)
    return Item(**created_item)


@router.get("", response_model=List[Item])
def get_items():
    """Get all items.
    
    Returns:
        List of all items
    """
    items = items_repo.get_all()
    return [Item(**item) for item in items]


@router.get("/{item_id}", response_model=Item)
def get_item(item_id: str):
    """Get an item by ID.
    
    Args:
        item_id: The ID of the item to retrieve
        
    Returns:
        The requested item
        
    Raises:
        HTTPException: 404 if item not found
    """
    item = items_repo.get(item_id)
    if item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Item with id '{item_id}' not found"
        )
    return Item(**item)


@router.put("/{item_id}", response_model=Item)
def update_item(item_id: str, item_update: ItemUpdate):
    """Update an existing item.
    
    Args:
        item_id: The ID of the item to update
        item_update: Updated item data
        
    Returns:
        The updated item
        
    Raises:
        HTTPException: 404 if item not found
    """
    # Get existing item first
    existing_item = items_repo.get(item_id)
    if existing_item is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Item with id '{item_id}' not found"
        )
    
    # Update only provided fields
    update_data = item_update.model_dump(exclude_unset=True)
    updated_item_dict = {**existing_item, **update_data}
    
    updated_item = items_repo.update(item_id, updated_item_dict)
    return Item(**updated_item)


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(item_id: str):
    """Delete an item by ID.
    
    Args:
        item_id: The ID of the item to delete
        
    Raises:
        HTTPException: 404 if item not found
    """
    deleted = items_repo.delete(item_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Item with id '{item_id}' not found"
        )
