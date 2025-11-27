import { useState, useEffect } from 'react'
import { getItems, createItem, updateItem, deleteItem } from './Items_api'
import type { Item, ItemCreate, ItemUpdate } from './Items_model'
import './Items.css'

export default function Items() {
    const [items, setItems] = useState<Item[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [editingId, setEditingId] = useState<string | null>(null)

    // Form state for creating new items
    const [newItem, setNewItem] = useState<ItemCreate>({
        name: '',
        description: '',
        price: 0,
    })

    // Form state for editing items
    const [editForm, setEditForm] = useState<ItemUpdate>({})

    // Load items on mount
    useEffect(() => {
        loadItems()
    }, [])

    async function loadItems() {
        try {
            setLoading(true)
            const data = await getItems()
            setItems(data)
            setError(null)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load items')
        } finally {
            setLoading(false)
        }
    }

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault()
        try {
            await createItem(newItem)
            setNewItem({ name: '', description: '', price: 0 })
            await loadItems()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create item')
        }
    }

    async function handleUpdate(id: string) {
        try {
            await updateItem(id, editForm)
            setEditingId(null)
            setEditForm({})
            await loadItems()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update item')
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this item?')) return

        try {
            await deleteItem(id)
            await loadItems()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete item')
        }
    }

    function startEdit(item: Item) {
        setEditingId(item.id)
        setEditForm({
            name: item.name,
            description: item.description,
            price: item.price,
        })
    }

    function cancelEdit() {
        setEditingId(null)
        setEditForm({})
    }

    return (
        <div className="items-container">
            <h2 className="items-header">📦 Items Management</h2>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {/* Create Form */}
            <div className="create-form">
                <h3>Create New Item</h3>
                <form onSubmit={handleCreate}>
                    <div className="form-grid">
                        <input
                            type="text"
                            placeholder="Name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            required
                            className="form-input"
                        />
                        <input
                            type="text"
                            placeholder="Description"
                            value={newItem.description || ''}
                            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                            className="form-input"
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={newItem.price}
                            onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) })}
                            required
                            step="0.01"
                            min="0"
                            className="form-input"
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        ➕ Add Item
                    </button>
                </form>
            </div>

            {/* Items List */}
            {loading ? (
                <p>Loading items...</p>
            ) : items.length === 0 ? (
                <p className="empty-message">
                    No items yet. Create one above!
                </p>
            ) : (
                <div className="items-table-container">
                    <table className="items-table">
                        <thead className="items-thead">
                            <tr>
                                <th className="items-th">Name</th>
                                <th className="items-th">Description</th>
                                <th className="items-th text-right">Price</th>
                                <th className="items-th text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id} className="items-tr">
                                    {editingId === item.id ? (
                                        // Edit mode
                                        <>
                                            <td className="items-td">
                                                <input
                                                    type="text"
                                                    value={editForm.name || ''}
                                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                    className="form-input"
                                                />
                                            </td>
                                            <td className="items-td">
                                                <input
                                                    type="text"
                                                    value={editForm.description || ''}
                                                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                                    className="form-input"
                                                />
                                            </td>
                                            <td className="items-td">
                                                <input
                                                    type="number"
                                                    value={editForm.price || 0}
                                                    onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
                                                    step="0.01"
                                                    min="0"
                                                    className="form-input"
                                                />
                                            </td>
                                            <td className="items-td text-center">
                                                <button
                                                    onClick={() => handleUpdate(item.id)}
                                                    className="btn btn-sm btn-save"
                                                >
                                                    💾 Save
                                                </button>
                                                <button
                                                    onClick={cancelEdit}
                                                    className="btn btn-sm btn-cancel"
                                                >
                                                    ✖ Cancel
                                                </button>
                                            </td>
                                        </>
                                    ) : (
                                        // View mode
                                        <>
                                            <td className="items-td font-bold">{item.name}</td>
                                            <td className="items-td text-muted">{item.description || '—'}</td>
                                            <td className="items-td price">
                                                ${item.price.toFixed(2)}
                                            </td>
                                            <td className="items-td text-center">
                                                <button
                                                    onClick={() => startEdit(item)}
                                                    className="btn btn-sm btn-edit"
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="btn btn-sm btn-delete"
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <p className="items-footer">
                Total items: <strong>{items.length}</strong>
            </p>
        </div>
    )
}
