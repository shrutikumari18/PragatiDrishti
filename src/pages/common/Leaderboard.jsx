import { useData } from "../../context/DataContext";


export default function Leaderboard() {
    const { contractors = [], feedbacks = [] } = useData() || {}

    // Sort contractors by rating
    const sortedContractors = [...contractors].sort((a, b) => b.rating - a.rating)

    // Calculate active citizens
    const citizenActivity = {}
    feedbacks.forEach(fb => {
        if (!fb.citizenId || fb.citizenId === 'guest') return
        citizenActivity[fb.citizenId] = (citizenActivity[fb.citizenId] || 0) + 1
    })

    const topCitizens = Object.entries(citizenActivity)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)

    return (
        <div style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'Inter, sans-serif' }}>
            <h1 style={{ fontSize: '2.5rem', color: '#0f172a', textAlign: 'center', marginBottom: '0.5rem' }}>🏆 National Trust Leaderboard</h1>
            <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '3rem' }}>Recognizing top-performing contractors and the most active civic contributors.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '2rem' }}>
                
                {/* Top Contractors */}
                <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🏗️ Top Tier Contractors</h2>
                    </div>
                    <div>
                        {sortedContractors.map((c, idx) => (
                            <div key={c.id} style={{ padding: '1.5rem', borderBottom: idx === sortedContractors.length - 1 ? 'none' : '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: idx === 0 ? '#fbbf24' : idx === 1 ? '#94a3b8' : '#b45309' }}>#{idx + 1}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>{c.name}</div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{c.completedProjects} Projects Completed</div>
                                </div>
                                <div style={{ background: '#fffbeb', color: '#d97706', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 800, fontSize: '1.25rem' }}>
                                    ⭐ {c.rating}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Most Active Citizens */}
                <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🗣️ Top Civic Contributors</h2>
                    </div>
                    <div>
                        {topCitizens.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>No mapped citizen activity yet.</div>
                        ) : (
                            topCitizens.map(([citizenId, count], idx) => (
                                <div key={citizenId} style={{ padding: '1.5rem', borderBottom: idx === topCitizens.length - 1 ? 'none' : '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>👤</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a' }}>{citizenId === 'Cit1' ? 'Ramesh Kumar' : citizenId}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Verified Citizen</div>
                                    </div>
                                    <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 700 }}>
                                        {count} Reports
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    )
}
