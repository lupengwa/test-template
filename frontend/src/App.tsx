import { useState, useEffect } from 'react'
import Items from './components/Items/Items'

function App() {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:8000'
        fetch(`${apiBase}/api/hello`)
            .then(res => res.json())
            .then(data => {
                setMessage(data.message)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    return (
        <div style={{ fontFamily: 'sans-serif', background: '#f5f7fa', minHeight: '100vh' }}>
            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '2rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h1 style={{ margin: 0, fontSize: '2rem' }}>🚀 Web Starter Project</h1>
                    <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
                        Full-stack web application with FastAPI backend and React frontend
                    </p>
                </div>
            </div>

            {/* Backend Status */}
            <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 2rem' }}>
                <div style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    marginBottom: '2rem'
                }}>
                    <h3 style={{ margin: '0 0 1rem 0' }}>Backend Status</h3>
                    {loading ? (
                        <p style={{ margin: 0, color: '#666' }}>Connecting to backend...</p>
                    ) : (
                        <p style={{ margin: 0 }}>
                            <strong style={{ color: '#28a745' }}>✅ {message}</strong>
                        </p>
                    )}
                </div>

                {/* Items CRUD Component */}
                <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <Items />
                </div>
            </div>
        </div>
    )
}

export default App
