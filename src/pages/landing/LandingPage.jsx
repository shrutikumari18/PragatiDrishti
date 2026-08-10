import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import LandingHeader from './sections/LandingHeader'
import HeroSection from './sections/HeroSection'
import TrustBar from './sections/TrustBar'
import ProblemsSection from './sections/ProblemsSection'
import FeaturesSection from './sections/FeaturesSection'
import HowItWorks from './sections/HowItWorks'
import MapSection from './sections/MapSection'
import CompareSection from './sections/CompareSection'
import UsersSection from './sections/UsersSection'
import CTASection from './sections/CTASection'
import LandingFooter from './sections/LandingFooter'
import styles from './LandingPage.module.css'

export default function LandingPage() {
    const navigate = useNavigate()
    const [showModal, setShowModal] = useState(false)

    // Used strictly for programmatic navigation when necessary, though most UI logic now routes through modal
    const goLogin = () => navigate(ROUTES.LOGIN)
    const goSignup = () => setShowModal(true)

    return (
        <div className={styles.page}>
            <LandingHeader onLogin={goLogin} onSignup={goSignup} />
            <main>
                <HeroSection onLogin={goLogin} onSignup={goSignup} />
                <TrustBar />
                <MapSection />
                <ProblemsSection />
                <FeaturesSection />
                <HowItWorks />
                <CompareSection onSignup={goSignup} />
                <UsersSection />
                <CTASection onLogin={goLogin} onSignup={goSignup} />
            </main>
            <LandingFooter />

            {/* Role Selection Modal for Get Started */}
            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
                    background: 'rgba(15, 23, 42, 0.8)', zIndex: 9999,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
                }}>
                    <div style={{
                        background: 'white', borderRadius: '1rem', padding: '2rem', maxWidth: '500px', width: '100%',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', position: 'relative'
                    }}>
                        <button 
                            onClick={() => setShowModal(false)}
                            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
                        >
                            &times;
                        </button>
                        <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '0.5rem', textAlign: 'center' }}>Choose Your Role</h2>
                        <p style={{ color: '#64748b', textAlign: 'center', marginBottom: '2rem' }}>How would you like to access PragatiDrishti?</p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button onClick={() => navigate(ROUTES.SIGNUP)} style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '0.5rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                                <span style={{ fontSize: '2rem' }}>👤</span>
                                <div>
                                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Citizen</div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Track projects, report issues, file RTI.</div>
                                </div>
                            </button>
                            
                            <button onClick={() => navigate(ROUTES.SIGNUP)} style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '0.5rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                                <span style={{ fontSize: '2rem' }}>🏛️</span>
                                <div>
                                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Government</div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Monitor funds, respond to feedback.</div>
                                </div>
                            </button>

                            <button onClick={() => navigate(ROUTES.SIGNUP)} style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '0.5rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                                <span style={{ fontSize: '2rem' }}>🏗️</span>
                                <div>
                                    <div style={{ fontWeight: 'bold', color: '#1e293b' }}>Contractor</div>
                                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Manage projects and log material usage.</div>
                                </div>
                            </button>

                            <button onClick={() => navigate('/guest-feedback')} style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '0.5rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                                <span style={{ fontSize: '2rem' }}>📢</span>
                                <div>
                                    <div style={{ fontWeight: 'bold', color: '#1d4ed8' }}>Give Feedback (Without Login)</div>
                                    <div style={{ fontSize: '0.85rem', color: '#3b82f6' }}>Directly log a geo-tagged issue quickly.</div>
                                </div>
                            </button>
                        </div>
                        
                        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                            Already have an account? <span onClick={() => navigate(ROUTES.LOGIN)} style={{ color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold' }}>Log in</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}