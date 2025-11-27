export interface Item {
    id: string
    name: string
    description: string | null
    price: number
    created_at: string
}

export interface ItemCreate {
    name: string
    description?: string | null
    price: number
}

export interface ItemUpdate {
    name?: string
    description?: string | null
    price?: number
}
