import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../hooks/useAuth'
import ImageUpload from '../../components/ImageUpload'

export default function ProjectDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { projects, addFeedback } = useData()
    const { user } = useAuth()
    const [showFeedback, setShowFeedback] = useState(false)
    const [feedbackText, setFeedbackText] = useState('')
    const [images, setImages] = useState([])

    const project = projects.find(p => p.id === id)
    
    if (!project) return <div style={{ padding: '2rem', textAlign: 'center' }}>Project Not Found</div>

    const handleFeedbackSubmit = () => {
        if (!feedbackText) return alert('Please enter feedback details.')
        addFeedback({
            projectId: project.id,
            citizenId: user ? (user.name || 'Citizen') : 'Guest',
            text: feedbackText,
            images: images
        })
        setShowFeedback(false)
        setFeedbackText('')
        setImages([])
        alert('Geo-tagged feedback securely submitted to authorities!')
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
            <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                ← Back to Dashboard
            </button>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', margin: 0, color: '#0f172a' }}>{project.name}</h1>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                        <span style={{ background: project.status === 'On Track' ? '#d1fae5' : project.status === 'Delayed' ? '#fef3c7' : '#fee2e2', color: project.status === 'On Track' ? '#10b981' : project.status === 'Delayed' ? '#d97706' : '#ef4444', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>{project.status}</span>
                        <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Contractor: <strong>{project.contractorName || 'Unassigned'}</strong></span>
                        <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Govt Phase: <strong>{project.govtPhase}</strong></span>
                    </div>
                </div>
                <button 
                    onClick={() => setShowFeedback(true)}
                    style={{ background: '#ef4444', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.2)' }}
                >
                    🚨 Report an Issue / Feedback
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* Left Col */}
                <div>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                        <h3 style={{ marginTop: 0, color: '#1e293b' }}>Project Overview</h3>
                        <p style={{ color: '#475569', lineHeight: 1.6 }}>Public infrastructure development at {project.district}, {project.state}. Tracked heavily via AI audits and citizen contributions.</p>
                        
                        <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase' }}>Total Budget</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>{project.budget}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase' }}>Verified Progress</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: project.progress < 50 ? '#f59e0b' : '#10b981' }}>{project.progress}%</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase' }}>Timeline</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 500, color: '#0f172a', marginTop: '0.3rem' }}>{project.timeline}</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ marginTop: 0, color: '#1e293b' }}>Fund Flow Tracker</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>Track how funds are being disbursed to the contractor.</p>
                        
                        <div style={{ paddingLeft: '1rem', borderLeft: '2px solid #3b82f6', position: 'relative' }}>
                            {[
                                { date: 'Oct 15, 2025', desc: 'Mobilization Advance Disbursed', amt: '₹0.5Cr', status: 'Cleared' },
                                { date: 'Jan 10, 2026', desc: 'Milestone 1: Excavation Complete', amt: '₹1.2Cr', status: 'Cleared' },
                                { date: 'Mar 05, 2026', desc: 'Milestone 2: Pipeline Laying (30%)', amt: '₹1.4Cr', status: 'Pending AI Verification' },
                            ].map((flow, i) => (
                                <div key={i} style={{ marginBottom: '1.5rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-1.45rem', top: '0.2rem', width: '12px', height: '12px', borderRadius: '50%', background: flow.status.includes('Pending') ? '#f59e0b' : '#3b82f6', border: '2px solid white' }}></div>
                                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>{flow.desc}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                                        <span style={{ color: '#64748b' }}>{flow.date} &bull; <span style={{ color: flow.status.includes('Pending') ? '#d97706' : '#059669' }}>{flow.status}</span></span>
                                        <span style={{ fontWeight: 'bold', color: '#0f172a' }}>{flow.amt}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Col */}
                <div>
                    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ marginTop: 0, color: '#1e293b' }}>Live Site Images</h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div style={{ width: '100%', height: '150px', background: '#cbd5e1', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                                Image 1 (Verified 2 days ago)
                            </div>
                            <div style={{ width: '100%', height: '150px', background: '#cbd5e1', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                                Image 2 (Verified 10 days ago)
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showFeedback && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
                }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', width: '500px', maxWidth: '90%' }}>
                        <h2 style={{ marginTop: 0 }}>Provide Feedback</h2>
                        <textarea 
                            value={feedbackText}
                            onChange={e => setFeedbackText(e.target.value)}
                            placeholder="Describe the issue... (e.g. Work is stalled, poor quality material)" 
                            rows={4} 
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', marginBottom: '1rem' }}
                        ></textarea>
                        
                        <ImageUpload onPhotosUploaded={setImages} maxPhotos={3} />
                        
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button onClick={() => setShowFeedback(false)} style={{ flex: 1, padding: '0.75rem', border: '1px solid #cbd5e1', background: 'white', borderRadius: '0.5rem', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={handleFeedbackSubmit} style={{ flex: 1, padding: '0.75rem', border: 'none', background: '#3b82f6', color: 'white', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 'bold' }}>Submit Report</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
