import { useState } from 'react'

const MOCK_PROJECTS = [
    { id: 1, name: 'Pune Metro Line 3', status: 'On Track', budget: '₹8,313Cr', x: 30, y: 40 },
    { id: 2, name: 'Katraj Flyover Upgrade', status: 'Delayed', budget: '₹140Cr', x: 45, y: 60 },
    { id: 3, name: 'Wakad Water Scheme', status: 'Flagged', budget: '₹55Cr', x: 20, y: 25 },
    { id: 4, name: 'Shivaji Nagar Smart Road', status: 'On Track', budget: '₹120Cr', x: 60, y: 35 },
    { id: 5, name: 'Hadapsar Hospital Wing', status: 'On Track', budget: '₹85Cr', x: 70, y: 70 },
]

export default function MapSection() {
    const [hovered, setHovered] = useState(null)

    return (
        <section style={{ padding: '4rem 2rem', background: '#f8fafc', position: 'relative' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', color: '#0f172a', fontWeight: 'bold' }}>Live Project Map</h2>
                    <p style={{ color: '#64748b', fontSize: '1.1rem', marginTop: '0.5rem' }}>See what's being built around you in real-time.</p>
                </div>

                <div style={{ 
                    position: 'relative', 
                    width: '100%', 
                    height: '500px', 
                    background: '#e2e8f0', 
                    borderRadius: '1rem', 
                    overflow: 'hidden',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                    backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)',
                    backgroundSize: '30px 30px'
                }}>
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontWeight: 'bold', color: '#334155', zIndex: 10 }}>
                        📍 Nationwide Monitoring
                    </div>
                    
                    {MOCK_PROJECTS.map(p => (
                        <div 
                            key={p.id}
                            style={{
                                position: 'absolute',
                                left: `${p.x}%`,
                                top: `${p.y}%`,
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: p.status === 'On Track' ? '#22c55e' : p.status === 'Delayed' ? '#f59e0b' : '#ef4444',
                                border: '3px solid white',
                                boxShadow: '0 0 0 4px rgba(255,255,255,0.5), 0 4px 6px rgba(0,0,0,0.1)',
                                cursor: 'pointer',
                                transform: hovered === p.id ? 'scale(1.2)' : 'scale(1)',
                                transition: 'all 0.2s',
                                zIndex: hovered === p.id ? 20 : 1
                            }}
                            onMouseEnter={() => setHovered(p.id)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {/* Pulse effect */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: '50%',
                                border: `2px solid ${p.status === 'On Track' ? '#22c55e' : p.status === 'Delayed' ? '#f59e0b' : '#ef4444'}`,
                                animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
                                opacity: 0.75
                            }} />

                            {hovered === p.id && (
                                <div style={{
                                    position: 'absolute',
                                    bottom: '120%',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    background: '#0f172a',
                                    color: 'white',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '0.5rem',
                                    width: 'max-content',
                                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
                                }}>
                                    <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{p.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Budget: {p.budget}</div>
                                    <div style={{ fontSize: '0.8rem', color: p.status === 'On Track' ? '#4ade80' : p.status === 'Delayed' ? '#fbbf24' : '#f87171' }}>
                                        Status: {p.status}
                                    </div>
                                    <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#3b82f6', cursor: 'pointer', textAlign: 'center' }}>
                                        View Details →
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    <style>{`
                        @keyframes ping {
                            75%, 100% { transform: scale(2); opacity: 0; }
                        }
                    `}</style>
                </div>
            </div>
        </section>
    )
}
