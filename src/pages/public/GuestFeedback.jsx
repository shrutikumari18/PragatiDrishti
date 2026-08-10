import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import { INDIAN_STATES } from '../../constants/states'
import { STATE_DISTRICTS } from '../../constants/districts'
import { useLanguage } from '../../context/LanguageContext'
import ImageUpload from '../../components/ImageUpload'

export default function GuestFeedback() {
    const navigate = useNavigate()
    const { projects, addFeedback } = useData()
    const { t, language, setLanguage } = useLanguage()
    
    const [selectedState, setSelectedState] = useState('')
    const [selectedDistrict, setSelectedDistrict] = useState('')
    const [selectedProject, setSelectedProject] = useState('')
    const [feedbackText, setFeedbackText] = useState('')
    const [images, setImages] = useState([])

    const stateDistricts = STATE_DISTRICTS[selectedState] || []

    const filteredProjects = projects.filter(p => p.state === selectedState && p.district === selectedDistrict)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!selectedProject || !feedbackText) return alert(t('feedback.fillRequired'))
        
        // Find if selected project matches ID or Name from existing projects
        const matchedProj = projects.find(p => p.id === selectedProject || p.name === selectedProject)
        
        addFeedback({
            projectId: matchedProj ? matchedProj.id : `Custom_${Date.now()}`,
            projectName: matchedProj ? matchedProj.name : selectedProject,
            citizenId: 'guest',
            text: feedbackText,
            images: images,
            state: selectedState,
            district: selectedDistrict
        })
        
        alert(t('feedback.successMsg'))
        navigate('/')
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', fontFamily: 'Inter, sans-serif' }}>
            {/* Language Selector Top Right */}
            <div style={{ position: 'absolute', top: '1rem', right: '2rem' }}>
                <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)} 
                    style={{ padding: '0.4rem', borderRadius: '4px', cursor: 'pointer', outline: 'none', border: '1px solid #cbd5e1', background: 'white', fontWeight: 'bold' }}
                >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी</option>
                    <option value="mr">मराठी</option>
                    <option value="bn">বাংলা</option>
                    <option value="ta">தமிழ்</option>
                    <option value="te">తెలుగు</option>
                    <option value="gu">ગુજરાતી</option>
                </select>
            </div>

            <div style={{ background: 'white', maxWidth: '600px', width: '100%', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <div style={{ background: '#3b82f6', color: 'white', padding: '2rem', textAlign: 'center' }}>
                    <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.8rem' }}>{t('feedback.title')}</h1>
                    <p style={{ margin: 0, opacity: 0.9 }}>{t('feedback.subtitle')}</p>
                </div>
                
                <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#334155' }}>{t('feedback.state')}</label>
                            <select 
                                value={selectedState} 
                                onChange={e => { setSelectedState(e.target.value); setSelectedDistrict(''); setSelectedProject(''); }}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                                required
                            >
                                <option value="">{t('feedback.selectState')}</option>
                                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#334155' }}>{t('feedback.district')}</label>
                            <select 
                                value={selectedDistrict} 
                                onChange={e => { setSelectedDistrict(e.target.value); setSelectedProject(''); }}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                                disabled={!selectedState}
                                required
                            >
                                <option value="">{t('feedback.selectDistrict')}</option>
                                {stateDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#334155' }}>{t('feedback.project')}</label>
                        <input 
                            type="text"
                            list="projects-datalist"
                            value={selectedProject} 
                            onChange={e => setSelectedProject(e.target.value)}
                            placeholder={t('feedback.typeProject')}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                            disabled={!selectedDistrict}
                            required
                        />
                        <datalist id="projects-datalist">
                            {filteredProjects.map(p => <option key={p.id} value={p.id}>{p.name} {p.status === 'Delayed' ? '(Delayed)' : ''}</option>)}
                        </datalist>
                        {selectedState && selectedDistrict && filteredProjects.length === 0 && (
                            <div style={{ fontSize: '0.8rem', color: '#ef4444', marginTop: '0.5rem' }}>{t('feedback.noProjects')}</div>
                        )}
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#334155' }}>{t('feedback.issueDetails')}</label>
                        <textarea 
                            value={feedbackText}
                            onChange={e => setFeedbackText(e.target.value)}
                            placeholder={t('feedback.describeIssue')}
                            rows={4}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <ImageUpload onPhotosUploaded={setImages} maxPhotos={3} />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="button" onClick={() => navigate(-1)} style={{ flex: 1, padding: '1rem', background: 'transparent', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', color: '#475569' }}>{t('feedback.cancel')}</button>
                        <button type="submit" style={{ flex: 2, padding: '1rem', background: '#3b82f6', border: 'none', borderRadius: '8px', fontWeight: 600, color: 'white', cursor: 'pointer' }}>{t('feedback.submit')}</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
