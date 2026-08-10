import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const AUDITS = [
    {
        id: 'A-2025-081',
        project: 'Nashik Road Widening',
        type: 'Financial Anomaly',
        severity: 'Critical',
        desc: 'Contractor logged 500 Tons of TMT Steel at ₹85,000/ton. Live market API indicates rate should be ₹55,000/ton. Anomaly detected: 54% markup over market value.',
        evidence: 'Market Rate API 08:30 AM 24/10/25',
        action: 'Hold Payment Disbursal',
        status: 'Unresolved'
    },
    {
        id: 'A-2025-082',
        project: 'Pune Metro Line 3',
        type: 'Timeline & Geographical Anomaly',
        severity: 'Critical',
        desc: 'Progress image uploaded for "Viaduct Complete". AI satellite image analysis from Cartosat-3 indicates no pillars constructed at geo-coords provided.',
        evidence: 'Cross-verified: Image Exif Data vs ISRO Satellite feed',
        action: 'Issue Show-Cause Notice',
        status: 'Unresolved'
    },
    {
        id: 'A-2025-083',
        project: 'Amravati Irrigation Canal',
        type: 'Tender Falsification',
        severity: 'High',
        desc: 'Contract renewal filed without public float. AI pattern matching detected same contractor ID under 5 different subsidiary names bidding in the same pool.',
        evidence: 'MCA Database Cross-referencing',
        action: 'Flag for Vigilance Enquiry',
        status: 'Resolved by Admin'
    }
]

export default function AIAuditPanel() {
    const navigate = useNavigate()
    const [selected, setSelected] = useState(AUDITS[0])
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
            {/* Header */}
            <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 2rem', background: '#0f172a', color: 'white' }}>
                <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer', fontSize: '1.2rem', padding: '0.25rem' }}>←</button>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2rem' }}>🤖</span> NyayBot Audit Core
                </div>
            </header>

            <div style={{ display: 'flex', flex: 1, padding: '2rem', gap: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                
                {/* Audit List */}
                <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '0 0 1rem 0' }}>Real-time Audit Logs</h2>
                    {AUDITS.map(a => (
                        <div 
                            key={a.id} 
                            onClick={() => setSelected(a)}
                            style={{ 
                                background: 'white', padding: '1.25rem', borderRadius: '12px', 
                                border: selected.id === a.id ? '2px solid #3b82f6' : '1px solid #e2e8f0',
                                cursor: 'pointer', boxShadow: selected.id === a.id ? '0 4px 6px -1px rgba(59,130,246,0.2)' : '0 1px 2px rgba(0,0,0,0.05)',
                                transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 700, background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px', color: '#475569' }}>{a.id}</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: 700, background: a.severity === 'Critical' ? '#fee2e2' : '#fef3c7', color: a.severity === 'Critical' ? '#ef4444' : '#d97706', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{a.severity}</span>
                            </div>
                            <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '0.25rem' }}>{a.project}</div>
                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{a.type}</div>
                        </div>
                    ))}
                </div>

                {/* Audit Detail */}
                <div style={{ flex: 1, background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                    {selected ? (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                                <div>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <h1 style={{ margin: 0, fontSize: '2rem', color: '#0f172a' }}>{selected.project}</h1>
                                        <span style={{ background: selected.status === 'Resolved by Admin' ? '#d1fae5' : '#fee2e2', color: selected.status === 'Resolved by Admin' ? '#10b981' : '#ef4444', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 700 }}>{selected.status}</span>
                                    </div>
                                    <div style={{ fontSize: '1.1rem', color: '#64748b', fontWeight: 500 }}>{selected.type}</div>
                                </div>
                                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '8px', textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>Audit ID</div>
                                    <div style={{ fontWeight: 600, color: '#0f172a' }}>{selected.id}</div>
                                </div>
                            </div>

                            <div style={{ background: '#fef2f2', borderLeft: '4px solid #ef4444', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                                <h3 style={{ margin: '0 0 0.5rem 0', color: '#9f1239', fontSize: '1.1rem' }}>AI Finding</h3>
                                <p style={{ margin: 0, color: '#be123c', lineHeight: 1.6 }}>{selected.desc}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                <div>
                                    <h3 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1.1rem' }}>Evidentiary Backing</h3>
                                    <div style={{ background: '#f1f5f9', padding: '1.5rem', borderRadius: '8px', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                        <div style={{ fontSize: '1.5rem' }}>📡</div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: '#334155', marginBottom: '0.25rem' }}>Data Source Cross-check</div>
                                            <div style={{ color: '#64748b', fontSize: '0.9rem' }}>{selected.evidence}</div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1.1rem' }}>Recommended Protocol</h3>
                                    <div style={{ background: '#eff6ff', padding: '1.5rem', borderRadius: '8px', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                        <div style={{ fontSize: '1.5rem' }}>⚖️</div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: '#1e40af', marginBottom: '0.25rem' }}>System Action</div>
                                            <div style={{ color: '#3b82f6', fontSize: '0.9rem' }}>{selected.action}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '2rem 0' }} />

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                <button style={{ padding: '0.75rem 1.5rem', background: 'white', border: '1px solid #cbd5e1', color: '#475569', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Dismiss False Positive</button>
                                <button style={{ padding: '0.75rem 1.5rem', background: '#e11d48', border: 'none', color: 'white', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(225,29,72,0.3)' }}>Execute "{selected.action}"</button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                            Select an audit log to view details.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
