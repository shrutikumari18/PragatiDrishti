import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../context/DataContext'
import { ROLES } from '../../constants/roles'
import ImageUpload from '../../components/ImageUpload'

export default function ProfilePage() {
    const { user } = useAuth()
    const { contractors, feedbacks } = useData()
    const [profilePic, setProfilePic] = useState('https://ui-avatars.com/api/?name=' + (user?.name || 'User') + '&background=random')

    const isContractor = user?.role === ROLES.CONTRACTOR.id
    
    // Find contractor stats if user is contractor
    const contractorData = isContractor ? contractors.find(c => c.id === 'C1') : null // Mocking logged in as C1 for now
    
    // Find citizen stats
    const citizenFeedbacks = feedbacks.filter(fb => fb.citizenId === 'Cit1') // Mocking logged in as Cit1

    const handlePicUpdate = (urls) => {
        if(urls.length > 0) {
            setProfilePic(urls[0])
        }
    }

    if (!user) return <div style={{ padding: '2rem', textAlign: 'center' }}>Please log in to view your profile.</div>

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'Inter, sans-serif' }}>
            <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                {/* Cover Banner */}
                <div style={{ height: '150px', background: 'linear-gradient(135deg, #1e293b, #3b82f6)' }}></div>
                
                {/* Top Info */}
                <div style={{ padding: '0 2rem 2rem 2rem', position: 'relative' }}>
                    <div style={{ marginTop: '-50px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div style={{ border: '4px solid white', borderRadius: '50%', width: '100px', height: '100px', background: '#e2e8f0', overflow: 'hidden' }}>
                            <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ background: '#f1f5f9', color: '#475569', padding: '0.4rem 1rem', borderRadius: '20px', fontWeight: 600, fontSize: '0.85rem' }}>
                            {user.role} Account
                        </span>
                    </div>

                    <h1 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontSize: '2rem' }}>{user.name}</h1>
                    <div style={{ color: '#64748b', fontSize: '1rem', marginBottom: '2rem' }}>{user.email}</div>

                    {/* Stats Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                        {isContractor ? (
                            <>
                                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem' }}>Company Details</div>
                                    <div style={{ fontWeight: 600, color: '#0f172a' }}>{contractorData?.name}</div>
                                    <div style={{ fontSize: '0.9rem', color: '#475569', marginTop: '0.5rem' }}>Experience: {contractorData?.experience}</div>
                                </div>
                                <div style={{ background: '#fffbeb', padding: '1.5rem', borderRadius: '12px', border: '1px solid #fde68a' }}>
                                    <div style={{ fontSize: '0.85rem', color: '#b45309', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem' }}>Public Rating & Stats</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: '#d97706' }}>⭐ {contractorData?.rating}</div>
                                    <div style={{ fontSize: '0.9rem', color: '#92400e', marginTop: '0.25rem' }}>{contractorData?.completedProjects} Projects Completed</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div style={{ background: '#eff6ff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #bfdbfe' }}>
                                    <div style={{ fontSize: '0.85rem', color: '#1d4ed8', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem' }}>Civic Engagements</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: '#2563eb' }}>{citizenFeedbacks.length}</div>
                                    <div style={{ fontSize: '0.9rem', color: '#1d4ed8', marginTop: '0.25rem' }}>Verified Reports Submitted</div>
                                </div>
                                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem' }}>Account Status</div>
                                    <div style={{ fontWeight: 600, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✅ KYC Verified Citizen</div>
                                </div>
                            </>
                        )}
                    </div>

                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
                        <h3 style={{ margin: '0 0 1rem 0', color: '#0f172a' }}>Update Profile Picture</h3>
                        <div style={{ width: '300px' }}>
                            <ImageUpload onPhotosUploaded={handlePicUpdate} maxPhotos={1} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
