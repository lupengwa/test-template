"""CSV-based repository implementation."""
import csv
import os
from datetime import datetime
from pathlib import Path
from typing import List, Optional
from uuid import uuid4
from filelock import FileLock

from .repository import Repository


class CSVRepository(Repository[dict]):
    """Repository implementation using CSV files for storage."""

    def __init__(self, file_path: str, fieldnames: List[str]):
        """Initialize CSV repository.
        
        Args:
            file_path: Path to the CSV file
            fieldnames: List of field names for the CSV
        """
        self.file_path = Path(file_path)
        self.lock_path = Path(f"{file_path}.lock")
        self.fieldnames = fieldnames
        
        # Ensure directory exists
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        
        # Create file with headers if it doesn't exist
        if not self.file_path.exists():
            with open(self.file_path, "w", newline="", encoding="utf-8") as f:
                writer = csv.DictWriter(f, fieldnames=self.fieldnames)
                writer.writeheader()

    def _read_all(self) -> List[dict]:
        """Read all rows from CSV file."""
        if not self.file_path.exists():
            return []
        
        with FileLock(self.lock_path):
            with open(self.file_path, "r", newline="", encoding="utf-8") as f:
                reader = csv.DictReader(f)
                return list(reader)

    def _write_all(self, items: List[dict]) -> None:
        """Write all rows to CSV file."""
        with FileLock(self.lock_path):
            with open(self.file_path, "w", newline="", encoding="utf-8") as f:
                writer = csv.DictWriter(f, fieldnames=self.fieldnames)
                writer.writeheader()
                writer.writerows(items)

    def create(self, item: dict) -> dict:
        """Create a new item in the CSV file."""
        # Generate ID and timestamp if not present
        if "id" not in item or not item["id"]:
            item["id"] = str(uuid4())
        if "created_at" not in item or not item["created_at"]:
            item["created_at"] = datetime.utcnow().isoformat()
        
        items = self._read_all()
        items.append(item)
        self._write_all(items)
        return item

    def get(self, item_id: str) -> Optional[dict]:
        """Get an item by ID."""
        items = self._read_all()
        for item in items:
            if item.get("id") == item_id:
                return item
        return None

    def get_all(self) -> List[dict]:
        """Get all items."""
        return self._read_all()

    def update(self, item_id: str, updated_item: dict) -> Optional[dict]:
        """Update an existing item."""
        items = self._read_all()
        for i, item in enumerate(items):
            if item.get("id") == item_id:
                # Preserve id and created_at
                updated_item["id"] = item_id
                updated_item["created_at"] = item.get("created_at", datetime.utcnow().isoformat())
                items[i] = updated_item
                self._write_all(items)
                return updated_item
        return None

    def delete(self, item_id: str) -> bool:
        """Delete an item by ID."""
        items = self._read_all()
        original_count = len(items)
        items = [item for item in items if item.get("id") != item_id]
        
        if len(items) < original_count:
            self._write_all(items)
            return True
        return False
