import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../context/DataContext'
import ImageUpload from '../../components/ImageUpload'
import ContractorLeaderboard from './ContractorLeaderboard'

export default function ContractorDashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { projects, materialLogs, addMaterialLog, progressUpdates, addProgressUpdate } = useData()
    
    const [activeTab, setActiveTab] = useState('projects')
    const [showMaterialModal, setShowMaterialModal] = useState(false)
    const [showUpdateModal, setShowUpdateModal] = useState(false)
    const [selectedProjectId, setSelectedProjectId] = useState('')

    // Form States
    const [matType, setMatType] = useState('')
    const [matQty, setMatQty] = useState('')
    const [matCost, setMatCost] = useState('')
    
    const [progPct, setProgPct] = useState('')
    const [progComment, setProgComment] = useState('')
    const [progImages, setProgImages] = useState([])

    // Hardcode C1 for contractor to match mock data context
    const contractorId = 'C1' 
    const myProjects = projects.filter(p => p.contractorId === contractorId)
    const myLogs = materialLogs.filter(l => l.contractorId === contractorId)

    const pendingProjects = myProjects.filter(p => p.progress === 0)
    const ongoingProjects = myProjects.filter(p => p.progress > 0 && p.progress < 100)
    const completedProjects = myProjects.filter(p => p.progress >= 100)

    const handleMaterialSubmit = (e) => {
        e.preventDefault()
        if(!selectedProjectId || !matType || !matQty || !matCost) return alert("Fill all fields")
        addMaterialLog({
            projectId: selectedProjectId,
            contractorId,
            item: `${matType} - ${matQty}`,
            cost: parseInt(matCost)
        })
        setShowMaterialModal(false)
        setMatType(''); setMatQty(''); setMatCost('')
        alert('Material Logged! Sent to AI for verification.')
    }

    const handleProgressSubmit = (e) => {
        e.preventDefault()
        if(!selectedProjectId || !progPct) return alert("Fill project and progress %")
        addProgressUpdate({
            projectId: selectedProjectId,
            contractorId,
            progress: progPct,
            comment: progComment,
            images: progImages
        })
        setShowUpdateModal(false)
        setProgPct(''); setProgComment(''); setProgImages([])
        alert('Progress Updated and Images sent to AI Core.')
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: '#0f172a', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f59e0b', color: 'white', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>P</div>
                    <div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>Pragati<em>Drishti</em></div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Contractor Portal</div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>🏗️</span>
                        <strong>{user?.name || 'Authorized Contractor'}</strong>
                    </div>
                    <button onClick={logout} style={{ padding: '0.5rem 1rem', background: '#1e293b', color: 'white', border: '1px solid #334155', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>Log Out</button>
                </div>
            </header>

            <div style={{ display: 'flex', flex: 1 }}>
                <aside style={{ width: '250px', background: 'white', borderRight: '1px solid #e2e8f0', padding: '1.5rem 1rem' }}>
                    <button onClick={() => setActiveTab('projects')} style={{ width: '100%', textAlign: 'left', padding: '0.75rem 1rem', background: activeTab === 'projects' ? '#fffbeb' : 'transparent', color: activeTab === 'projects' ? '#d97706' : '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span>🏢</span> My Projects
                    </button>
                    <button onClick={() => setActiveTab('logs')} style={{ width: '100%', textAlign: 'left', padding: '0.75rem 1rem', background: activeTab === 'logs' ? '#fffbeb' : 'transparent', color: activeTab === 'logs' ? '#d97706' : '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span>📋</span> Verification Logs
                    </button>
                    <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '1rem 0' }} />
                    <button onClick={() => setActiveTab('leaderboard')} style={{ width: '100%', textAlign: 'left', padding: '0.75rem 1rem', background: activeTab === 'leaderboard' ? '#fffbeb' : 'transparent', color: activeTab === 'leaderboard' ? '#d97706' : '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span>🏆</span> Performance & Leaderboard
                    </button>
                </aside>

                <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h1 style={{ margin: 0, color: '#0f172a', fontSize: '2rem' }}>{activeTab === 'projects' ? 'My Assigned Projects' : activeTab === 'leaderboard' ? 'Performance Leaderboard' : 'Material Logs & Verification'}</h1>
                        {activeTab === 'projects' && (
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button onClick={() => setShowMaterialModal(true)} style={{ background: 'white', border: '1px solid #cbd5e1', color: '#334155', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>💰</span> Log Material Expense</button>
                                <button onClick={() => setShowUpdateModal(true)} style={{ background: '#f59e0b', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>📸</span> Update Project Progress</button>
                            </div>
                        )}
                    </div>

                    {activeTab === 'projects' ? (
                        <>
                            <h2 style={{ fontSize: '1.25rem', color: '#475569', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Ongoing Projects ({ongoingProjects.length})</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                                {ongoingProjects.length === 0 && <span style={{ color: '#94a3b8' }}>No ongoing projects.</span>}
                                {ongoingProjects.map(p => (
                                    <ProjectCard key={p.id} project={p} />
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ flex: 1 }}>
                                    <h2 style={{ fontSize: '1.25rem', color: '#475569', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Pending Start ({pendingProjects.length})</h2>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {pendingProjects.length === 0 && <span style={{ color: '#94a3b8' }}>No pending projects.</span>}
                                        {pendingProjects.map(p => <ProjectCard key={p.id} project={p} small />)}
                                    </div>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h2 style={{ fontSize: '1.25rem', color: '#475569', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Completed ({completedProjects.length})</h2>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {completedProjects.length === 0 && <span style={{ color: '#94a3b8' }}>No completed projects.</span>}
                                        {completedProjects.map(p => <ProjectCard key={p.id} project={p} small />)}
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : activeTab === 'leaderboard' ? (
                        <ContractorLeaderboard user={user} />
                    ) : (
                        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead style={{ background: '#f8fafc', fontSize: '0.85rem', textTransform: 'uppercase', color: '#64748b' }}>
                                    <tr>
                                        <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Date</th>
                                        <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Project Code</th>
                                        <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Log Item</th>
                                        <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>Total Cost</th>
                                        <th style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0' }}>AI Verification Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {myLogs.length === 0 && (
                                        <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>No material logs submitted yet.</td></tr>
                                    )}
                                    {myLogs.map((log, i) => (
                                        <tr key={log.id} style={{ borderBottom: i === myLogs.length - 1 ? 'none' : '1px solid #f1f5f9', fontSize: '0.95rem' }}>
                                            <td style={{ padding: '1rem 1.5rem', color: '#475569' }}>{new Date(log.timestamp).toLocaleDateString()}</td>
                                            <td style={{ padding: '1rem 1.5rem', fontWeight: 600, color: '#0f172a' }}>{log.projectId}</td>
                                            <td style={{ padding: '1rem 1.5rem', color: '#334155' }}>{log.item}</td>
                                            <td style={{ padding: '1rem 1.5rem', color: '#0f172a', fontWeight: 700 }}>₹{log.cost.toLocaleString('en-IN')}</td>
                                            <td style={{ padding: '1rem 1.5rem' }}>
                                                <span style={{ color: log.status.includes('Flagged') ? '#ef4444' : log.status.includes('Waiting') ? '#d97706' : '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    {log.status.includes('Flagged') ? '❌' : log.status.includes('Waiting') ? '⏳' : '✅'} {log.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </main>
            </div>

            {/* Modal: Log Material */}
            {showMaterialModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <form onSubmit={handleMaterialSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '12px', width: '400px' }}>
                        <h2 style={{ margin: '0 0 1.5rem 0' }}>Log Material Usage</h2>
                        <select value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)} required style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                            <option value="">Select an active project...</option>
                            {myProjects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                        <input type="text" value={matType} onChange={e => setMatType(e.target.value)} placeholder="Material Type (e.g. TMT Steel Coils)" required style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                        <input type="text" value={matQty} onChange={e => setMatQty(e.target.value)} placeholder="Quantity Used (e.g. 500 Tons)" required style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                        <input type="number" value={matCost} onChange={e => setMatCost(e.target.value)} placeholder="Total Expenditure (₹)" required style={{ width: '100%', padding: '0.75rem', marginBottom: '1.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                        
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1.5rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '6px' }}>
                            <strong>Note:</strong> Logged materials are instantly cross-checked by our AI against real-time market rates.
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="button" onClick={() => setShowMaterialModal(false)} style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: '1px solid #cbd5e1', borderRadius: '6px', fontWeight: 'bold' }}>Cancel</button>
                            <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Submit Log</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Modal: Update Progress */}
            {showUpdateModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <form onSubmit={handleProgressSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '12px', width: '500px' }}>
                        <h2 style={{ margin: '0 0 1.5rem 0' }}>Update Site Progress</h2>
                        <select value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)} required style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                            <option value="">Select an active project...</option>
                            {myProjects.map(p => <option key={p.id} value={p.id}>{p.name} (Current: {p.progress}%)</option>)}
                        </select>
                        <input type="number" min="0" max="100" value={progPct} onChange={e => setProgPct(e.target.value)} placeholder="New Overall Progress %" required style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                        <textarea value={progComment} onChange={e => setProgComment(e.target.value)} placeholder="Details of work completed..." rows={3} style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                        
                        <ImageUpload onPhotosUploaded={setProgImages} maxPhotos={4} />
                        
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1.5rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '6px', marginTop: '1rem' }}>
                            <strong>Note:</strong> Images are checked by AI models against satellite data and structural plans to ensure authenticity.
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="button" onClick={() => setShowUpdateModal(false)} style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: '1px solid #cbd5e1', borderRadius: '6px', fontWeight: 'bold' }}>Cancel</button>
                            <button type="submit" style={{ flex: 1, padding: '0.75rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Upload to AI Core</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    )
}

function ProjectCard({ project, small = false }) {
    return (
        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', padding: small ? '1rem' : '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: small ? '0.5rem' : '1rem' }}>
                <div style={{ fontWeight: 700, fontSize: small ? '1rem' : '1.1rem', color: '#0f172a' }}>{project.name}</div>
                <div style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px', color: '#64748b' }}>{project.id}</div>
            </div>
            {!small && (
                <div style={{ margin: '1rem 0', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                    <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.25rem' }}>Allocated Budget</div>
                    <div style={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a' }}>{project.budget}</div>
                </div>
            )}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
                <div style={{ flex: 1, height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${project.progress}%`, height: '100%', background: project.progress === 100 ? '#10b981' : '#3b82f6' }}></div>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>{project.progress}%</div>
            </div>
            {!small && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                    <span style={{ color: '#64748b' }}>Status:</span>
                    <span style={{ fontWeight: 600, color: project.status.includes('Waiting') ? '#d97706' : project.status.includes('Flagged') ? '#ef4444' : '#10b981' }}>{project.status}</span>
                </div>
            )}
        </div>
    )
}
