const API_BASE = import.meta.env.VITE_API_BASE || "/api";

function adminHeaders() {
    try {
        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('admin_token') : null
        return token ? { 'X-Admin-Token': token } : {}
    } catch {
        return {}
    }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
        headers: { 'Content-Type': 'application/json', ...adminHeaders(), ...(init?.headers || {}) },
        ...init,
    })
    if (!res.ok) {
        const detail = await res.json().catch(() => ({}))
        throw new Error(detail?.detail || `Request failed: ${res.status}`)
    }
    if (res.status === 204) {
        return {} as T
    }
    return res.json()
}

export async function apiForm<T>(path: string, form: FormData): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        body: form,
        headers: { ...adminHeaders() },
    })
    if (!res.ok) {
        const detail = await res.json().catch(() => ({}))
        throw new Error(detail?.detail || `Request failed: ${res.status}`)
    }
    return res.json()
}

export { API_BASE }
