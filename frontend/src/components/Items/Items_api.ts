/**
 * API client functions for Items CRUD operations
 */
import { api } from '../../api/client'
import type { Item, ItemCreate, ItemUpdate } from './Items_model'

/**
 * Get all items
 */
export async function getItems(): Promise<Item[]> {
    return api<Item[]>('/items')
}

/**
 * Get a single item by ID
 */
export async function getItem(id: string): Promise<Item> {
    return api<Item>(`/items/${id}`)
}

/**
 * Create a new item
 */
export async function createItem(data: ItemCreate): Promise<Item> {
    return api<Item>('/items', {
        method: 'POST',
        body: JSON.stringify(data),
    })
}

/**
 * Update an existing item
 */
export async function updateItem(id: string, data: ItemUpdate): Promise<Item> {
    return api<Item>(`/items/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    })
}

/**
 * Delete an item
 */
export async function deleteItem(id: string): Promise<void> {
    await api<void>(`/items/${id}`, {
        method: 'DELETE',
    })
}
