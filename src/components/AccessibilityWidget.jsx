import { useState, useEffect } from 'react'

export default function AccessibilityWidget() {
    const [scale, setScale] = useState(100)

    useEffect(() => {
        document.documentElement.style.fontSize = `${scale}%`
    }, [scale])

    const changeScale = (delta) => {
        setScale(prev => {
            const newScale = prev + delta
            if (newScale >= 80 && newScale <= 130) return newScale
            return prev
        })
    }

    const resetScale = () => setScale(100)

    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            background: 'white',
            padding: '0.5rem',
            borderRadius: '2rem',
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            zIndex: 999999,
        }}>
            <div style={{ padding: '0 0.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>A±</div>
            <div style={{ width: '1px', height: '1.5rem', background: '#e2e8f0' }} />
            <button 
                onClick={() => changeScale(-10)} 
                title="Zoom Out (A-)"
                style={{ ...btnStyle, fontSize: '0.9rem' }}
            >
                A-
            </button>
            <button 
                onClick={resetScale} 
                title="Reset Zoom (A)"
                style={{ ...btnStyle, fontWeight: 700 }}
            >
                A
            </button>
            <button 
                onClick={() => changeScale(10)} 
                title="Zoom In (A+)"
                style={{ ...btnStyle, fontSize: '1.1rem' }}
            >
                A+
            </button>
        </div>
    )
}

const btnStyle = {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 600,
    color: '#0f172a',
    transition: '0.2s',
    outline: 'none'
}
