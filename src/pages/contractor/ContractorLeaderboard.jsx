import React from 'react';
import { useData } from '../../context/DataContext';

export default function ContractorLeaderboard({ user }) {
    const { contractors = [], projects = [] } = useData() || {};

    const currentContractorId = 'C1'; // Mock logged-in contractor ID matching the rest of the file
    const myProjects = projects.filter(p => p.contractorId === currentContractorId);
    
    // Sort contractors by rating
    const sortedContractors = [...contractors].sort((a, b) => b.rating - a.rating);
    const myRank = sortedContractors.findIndex(c => c.id === currentContractorId) + 1;
    const me = sortedContractors.find(c => c.id === currentContractorId);

    const completed = myProjects.filter(p => p.progress >= 100).length;
    const active = myProjects.filter(p => p.progress < 100 && p.progress > 0).length;

    return (
        <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '2rem' }}>
                
                {/* Left: Performance Profile */}
                <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{ width: '80px', height: '80px', background: '#f59e0b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', fontSize: '2.5rem', fontWeight: 'bold' }}>
                            {me?.name.charAt(0) || 'C'}
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#0f172a' }}>{me?.name || 'My Company'}</h2>
                            <div style={{ color: '#64748b' }}>Verified PragatiDrishti Partner</div>
                            <div style={{ background: '#fffbeb', color: '#d97706', padding: '0.2rem 0.8rem', borderRadius: '1rem', display: 'inline-block', marginTop: '0.5rem', fontWeight: 'bold' }}>
                                ⭐ {me?.rating || 'Unrated'} Rating
                            </div>
                        </div>
                        <div style={{ marginLeft: 'auto', textAlign: 'center', background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>District Rank</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: myRank === 1 ? '#f59e0b' : '#334155' }}>#{myRank || '-'}</div>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', color: '#334155', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Project Metrics</h3>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ flex: 1, background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#10b981' }}>{completed}</div>
                            <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Successfully Completed</div>
                        </div>
                        <div style={{ flex: 1, background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#3b82f6' }}>{active}</div>
                            <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Active Projects</div>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', color: '#334155', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Performance Badges</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#dcfce7', borderRadius: '12px', border: '1px solid #86efac' }}>
                            <div style={{ fontSize: '2rem' }}>🟢</div>
                            <div>
                                <div style={{ fontWeight: 700, color: '#166534' }}>0 Flagged Audits</div>
                                <div style={{ fontSize: '0.8rem', color: '#15803d' }}>Clean AI verification record</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#fef3c7', borderRadius: '12px', border: '1px solid #fde047' }}>
                            <div style={{ fontSize: '2rem' }}>⚡</div>
                            <div>
                                <div style={{ fontWeight: 700, color: '#92400e' }}>On-Time Deliveries</div>
                                <div style={{ fontSize: '0.8rem', color: '#b45309' }}>85% projects delivered on time</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: National Leaderboard */}
                <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🏆 Top State Contractors</h2>
                    </div>
                    <div>
                        {sortedContractors.map((c, idx) => (
                            <div key={c.id} style={{ padding: '1.5rem', borderBottom: idx === sortedContractors.length - 1 ? 'none' : '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '1.5rem', background: c.id === currentContractorId ? '#f0f9ff' : 'transparent' }}>
                                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: idx === 0 ? '#fbbf24' : idx === 1 ? '#94a3b8' : '#b45309', minWidth: '40px' }}>#{idx + 1}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: c.id === currentContractorId ? '#0369a1' : '#0f172a' }}>
                                        {c.name} {c.id === currentContractorId && <span style={{ fontSize: '0.8rem', color: '#0284c7', background: '#e0f2fe', padding: '0.1rem 0.5rem', borderRadius: '1rem', marginLeft: '0.5rem' }}>You</span>}
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{c.completedProjects} Projects Completed</div>
                                </div>
                                <div style={{ background: '#fffbeb', color: '#d97706', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 800, fontSize: '1.1rem' }}>
                                    ⭐ {c.rating}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
