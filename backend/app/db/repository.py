"""Abstract repository interface for database operations."""
from abc import ABC, abstractmethod
from typing import List, Optional, TypeVar, Generic

T = TypeVar("T")


class Repository(ABC, Generic[T]):
    """Abstract base class for repository pattern implementation."""

    @abstractmethod
    def create(self, item: T) -> T:
        """Create a new item in the repository.
        
        Args:
            item: The item to create
            
        Returns:
            The created item with ID assigned
        """
        pass

    @abstractmethod
    def get(self, item_id: str) -> Optional[T]:
        """Get an item by ID.
        
        Args:
            item_id: The ID of the item to retrieve
            
        Returns:
            The item if found, None otherwise
        """
        pass

    @abstractmethod
    def get_all(self) -> List[T]:
        """Get all items from the repository.
        
        Returns:
            List of all items
        """
        pass

    @abstractmethod
    def update(self, item_id: str, item: T) -> Optional[T]:
        """Update an existing item.
        
        Args:
            item_id: The ID of the item to update
            item: The updated item data
            
        Returns:
            The updated item if found, None otherwise
        """
        pass

    @abstractmethod
    def delete(self, item_id: str) -> bool:
        """Delete an item by ID.
        
        Args:
            item_id: The ID of the item to delete
            
        Returns:
            True if deleted, False if not found
        """
        pass
