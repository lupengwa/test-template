"""Pydantic models for data validation."""
from typing import Optional
from pydantic import BaseModel, Field


class ItemBase(BaseModel):
    """Base model for Item."""
    name: str = Field(..., min_length=1, max_length=100, description="Name of the item")
    description: Optional[str] = Field(None, max_length=500, description="Description of the item")
    price: float = Field(..., ge=0, description="Price of the item")


class ItemCreate(ItemBase):
    """Model for creating a new item."""
    pass


class ItemUpdate(BaseModel):
    """Model for updating an existing item."""
    name: Optional[str] = Field(None, min_length=1, max_length=100, description="Name of the item")
    description: Optional[str] = Field(None, max_length=500, description="Description of the item")
    price: Optional[float] = Field(None, ge=0, description="Price of the item")


class Item(ItemBase):
    """Model for item response with metadata."""
    id: str = Field(..., description="Unique identifier for the item")
    created_at: str = Field(..., description="Timestamp when the item was created")
    
    class Config:
        from_attributes = True

def my_function(args):
    """Description"""
    pass
    
