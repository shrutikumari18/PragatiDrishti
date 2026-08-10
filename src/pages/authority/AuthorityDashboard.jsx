import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../context/DataContext'
import styles from './AuthorityDashboard.module.css'

export default function GovDashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { projects, feedbacks, materialLogs } = useData()
    
    const [actionModal, setActionModal] = useState(null) // 'export' | 'alert'
    const [selectedProject, setSelectedProject] = useState(null)

    // Compute KPIs
    const activeProjects = projects.length
    const delayedProjects = projects.filter(p => p.status === 'Delayed').length
    const flaggedProjects = projects.filter(p => p.status === 'Flagged').length
    const completedProjects = projects.filter(p => p.progress === 100).length

    const KPI = [
        { icon: '📋', label: 'Total Tracked Projects', value: activeProjects, color: '#10b981', bg: '#d1fae5' },
        { icon: '⏱️', label: 'Currently Delayed', value: delayedProjects, color: '#f59e0b', bg: '#fef3c7' },
        { icon: '🚨', label: 'Flagged Anomalies', value: flaggedProjects, color: '#ef4444', bg: '#fee2e2' },
        { icon: '✅', label: 'Successfully Completed', value: completedProjects, color: '#3b82f6', bg: '#dbeafe' },
    ]

    const handleActionModal = (type) => setActionModal(type)
    const closeModals = () => { setActionModal(null); setSelectedProject(null); }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
            {/* ── HEADER ── */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: 'white', borderBottom: '1px solid #e2e8f0', zIndex: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                    <div style={{ background: '#3b82f6', color: 'white', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>P</div>
                    <div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Pragati<em>Drishti</em></div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Government Administrator Portal</div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fee2e2', color: '#ef4444', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <span style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span> LIVE
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#334155' }}>
                        <span style={{ fontSize: '1.5rem' }}>🏛️</span>
                        <strong>{user?.name || 'Authorized Officer'}</strong>
                    </div>
                    <button onClick={logout} style={{ padding: '0.5rem 1rem', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, transition: '0.2s' }}>Log Out</button>
                </div>
            </header>

            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                {/* ── SIDEBAR ── */}
                <aside style={{ width: '260px', background: 'white', borderRight: '1px solid #e2e8f0', padding: '1.5rem 1rem', overflowY: 'auto' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', paddingLeft: '0.75rem' }}>Monitoring</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: '#eff6ff', color: '#1d4ed8', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', marginBottom: '0.25rem' }}><span>📊</span> Master Dashboard</div>
                    <div onClick={() => navigate('/leaderboard')} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: '#475569', borderRadius: '8px', cursor: 'pointer', marginBottom: '1.5rem', transition: '0.2s' }}><span>📈</span> Agency & Citizen Leaderboard</div>

                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', paddingLeft: '0.75rem' }}>Action Center</div>
                    <div onClick={() => navigate('/authority/ai-audit')} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: '#475569', borderRadius: '8px', cursor: 'pointer', marginBottom: '1.5rem', transition: '0.2s', background: '#fff1f2' }}><span>🤖</span> AI Audit Core <span style={{ background: '#ef4444', color: 'white', fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '10px', marginLeft: 'auto' }}>3</span></div>
                </aside>

                {/* ── MAIN ── */}
                <main style={{ flex: 1, padding: '2.5rem', overflowY: 'auto' }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                        <div>
                            <h1 style={{ fontSize: '2rem', color: '#0f172a', margin: '0 0 0.5rem 0' }}>National Oversight Dashboard</h1>
                            <p style={{ color: '#64748b', margin: 0, fontSize: '0.95rem' }}>Pan-India Infrastructure Fund Monitoring</p>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={() => handleActionModal('export')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', border: '1px solid #cbd5e1', color: '#334155', padding: '0.6rem 1.2rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>📥 Export Data</button>
                            <button onClick={() => handleActionModal('alert')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#3b82f6', border: 'none', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(59,130,246,0.3)' }}>🔔 Set Condition Alerts</button>
                        </div>
                    </div>

                    {/* KPIs */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                        {KPI.map(k => (
                            <div key={k.label} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>{k.icon}</div>
                                </div>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>{k.value}</div>
                                <div style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: 500 }}>{k.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* PROJECTS TABLE */}
                    <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>Live Project Registry</h2>
                            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>Click any project wrapper to view granular cross-referenced data</span>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: '#f8fafc', color: '#475569', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                <tr>
                                    <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Project Descriptor</th>
                                    <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Total Budget</th>
                                    <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Govt Phase</th>
                                    <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>AI Verified Progress</th>
                                    <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>System Status</th>
                                </tr>
                            </thead>
                            <tbody style={{ fontSize: '0.95rem' }}>
                                {projects.map((p, i) => {
                                    return (
                                        <tr key={p.id} onClick={() => setSelectedProject(p)} style={{ borderBottom: i === projects.length - 1 ? 'none' : '1px solid #f1f5f9', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                            <td style={{ padding: '1.2rem 1.5rem' }}>
                                                <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '0.25rem' }}>{p.name}</div>
                                                <div style={{ fontSize: '0.75rem', background: '#e2e8f0', color: '#475569', display: 'inline-block', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>{p.state} - {p.district}</div>
                                            </td>
                                            <td style={{ padding: '1.2rem 1.5rem', color: '#334155', fontWeight: 500 }}>{p.budget}</td>
                                            <td style={{ padding: '1.2rem 1.5rem', color: '#334155', fontWeight: 500 }}>{p.govtPhase}</td>
                                            <td style={{ padding: '1.2rem 1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <div style={{ width: '100px', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                                        <div style={{ width: `${p.progress}%`, height: '100%', background: p.status === 'Delayed' ? '#f59e0b' : p.status === 'Flagged' ? '#ef4444' : '#10b981', borderRadius: '4px' }}></div>
                                                    </div>
                                                    <span style={{ fontWeight: 600, color: '#334155' }}>{p.progress}%</span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.2rem 1.5rem' }}>
                                                <span style={{ 
                                                    background: p.status === 'Delayed' ? '#fef3c7' : p.status === 'Flagged' ? '#fee2e2' : '#d1fae5', 
                                                    color: p.status === 'Delayed' ? '#d97706' : p.status === 'Flagged' ? '#ef4444' : '#10b981', 
                                                    padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 700 
                                                }}>{p.status}</span>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>

            {/* ACTION MODALS */}
            {actionModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', width: '500px', maxWidth: '90%', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                        <h2 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1.5rem' }}>
                            {actionModal === 'export' ? '📥 Export Comprehensive Report' : '🔔 Configure Parameter Alerts'}
                        </h2>
                        {actionModal === 'export' ? (
                            <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>
                                Generating an export will download a cryptographically signed CSV/PDF containing real-time project metrics, fund disbursement histories, contractor details, and citizen feedback.
                            </p>
                        ) : (
                            <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>
                                <strong>How this works:</strong> You can define threshold parameters (e.g. <em>"If material cost &gt; 20% of market value"</em>). PragatiDrishti's AI agent will automatically monitor incoming data and dispatch SMS/Email alerts.
                            </p>
                        )}
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button onClick={closeModals} style={{ padding: '0.75rem 1.5rem', background: '#f1f5f9', color: '#334155', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Close</button>
                            <button onClick={() => { alert('Action Triggered Successfuly!'); closeModals(); }} style={{ padding: '0.75rem 1.5rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                                {actionModal === 'export' ? 'Download Report' : 'Save Alert Rule'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* PROJECT DETAIL INSPECTOR MODAL */}
            {selectedProject && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', width: '1000px', maxWidth: '95%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '1.5rem' }}>
                            <div>
                                <h2 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontSize: '1.8rem' }}>{selectedProject.name}</h2>
                                <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
                                    <span>Code: <strong>{selectedProject.id}</strong></span>
                                    <span>Phase: <strong>{selectedProject.govtPhase}</strong></span>
                                    <span>Contractor: <strong>{selectedProject.contractorName || 'Unassigned'}</strong></span>
                                </div>
                            </div>
                            <button onClick={closeModals} style={{ background: '#f1f5f9', color: '#334155', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>✕ Close</button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                            {/* Left Col: Contractor Updates */}
                            <div>
                                <h3 style={{ fontSize: '1.2rem', color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🏗️ Contractor Master Ledger</h3>
                                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', minHeight: '300px' }}>
                                    {materialLogs.filter(l => l.projectId === selectedProject.id).length === 0 ? <span style={{ color: '#94a3b8' }}>No contractor logs found.</span> : null}
                                    {materialLogs.filter(l => l.projectId === selectedProject.id).map(log => (
                                        <div key={log.id} style={{ background: 'white', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span style={{ fontWeight: 600, color: '#0f172a' }}>{log.item}</span>
                                                <span style={{ fontWeight: 700, color: '#0f172a' }}>₹{log.cost.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.75rem' }}>Submitted: {new Date(log.timestamp).toLocaleDateString()}</div>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                {log.status.includes('Waiting') && (
                                                    <>
                                                        <button style={{ padding: '0.4rem 0.8rem', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Reject</button>
                                                        <button style={{ padding: '0.4rem 0.8rem', background: '#d1fae5', color: '#10b981', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Approve</button>
                                                    </>
                                                )}
                                                {!log.status.includes('Waiting') && <span style={{ color: log.status.includes('Flagged') ? '#ef4444' : '#10b981', fontWeight: 600, fontSize: '0.85rem' }}>{log.status}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Col: Citizen Feedback */}
                            <div>
                                <h3 style={{ fontSize: '1.2rem', color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🗣️ Citizen Feedback & Imagery</h3>
                                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', minHeight: '300px' }}>
                                    {feedbacks.filter(f => f.projectId === selectedProject.id).length === 0 ? <span style={{ color: '#94a3b8' }}>No generic feedback found.</span> : null}
                                    {feedbacks.filter(f => f.projectId === selectedProject.id).map(fb => (
                                        <div key={fb.id} style={{ background: 'white', padding: '1.25rem', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '1rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.8rem' }}>
                                                <span style={{ fontWeight: 600, color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>👤 {fb.citizenId}</span>
                                                <span style={{ color: '#94a3b8' }}>{new Date(fb.timestamp).toLocaleDateString()}</span>
                                            </div>
                                            <p style={{ margin: '0 0 1rem 0', color: '#334155', lineHeight: 1.5 }}>"{fb.text}"</p>
                                            
                                            {fb.images && fb.images.length > 0 && (
                                                <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                                                    {fb.images.map((imgUrl, i) => (
                                                        <img key={i} src={imgUrl} alt="Citizen Evidence" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}
            
            <style>{`
                @keyframes pulse { 0% { opacity: 0.5; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.2); } 100% { opacity: 0.5; transform: scale(0.8); } }
            `}</style>
        </div>
    )
}