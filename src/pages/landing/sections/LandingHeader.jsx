import { useState, useEffect } from 'react'
import { useLanguage } from '../../../context/LanguageContext'
import styles from './LandingHeader.module.css'

export default function LandingHeader({ onLogin, onSignup }) {
    const [scrolled, setScrolled] = useState(false)
    const { language, setLanguage, t } = useLanguage()

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 24)
        window.addEventListener('scroll', fn, { passive: true })
        return () => window.removeEventListener('scroll', fn)
    }, [])

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>

                <div className={styles.logo}>
                    <div className={styles.emblem}>P</div>
                    <div>
                        <div className={styles.name}>
                            Pragati<em>Drishti</em>
                        </div>
                        <div className={styles.tagline}>Public Fund Transparency</div>
                    </div>
                </div>

                <nav className={styles.nav}>
                    <a href="#features" className={styles.link}>{t('nav.features')}</a>
                    <a href="#how" className={styles.link}>{t('nav.howItWorks')}</a>
                    <a href="#compare" className={styles.link}>{t('nav.transparency')}</a>
                    <a href="#users" className={styles.link}>For Citizens</a>
                </nav>

                <div className={styles.right}>
                    <select 
                        value={language} 
                        onChange={(e) => setLanguage(e.target.value)} 
                        className={styles.langBtn} 
                        style={{ padding: '0.4rem', borderRadius: '4px', cursor: 'pointer', outline: 'none', border: '1px solid #cbd5e1', background: 'white' }}
                    >
                        <option value="en">English</option>
                        <option value="hi">हिन्दी</option>
                        <option value="mr">मराठी</option>
                        <option value="bn">বাংলা</option>
                        <option value="ta">தமிழ்</option>
                        <option value="te">తెలుగు</option>
                        <option value="gu">ગુજરાતી</option>
                    </select>
                    <button className={styles.signupBtn} onClick={onSignup}>{t('nav.getStarted')} →</button>
                </div>

            </div>
        </header>
    )
}