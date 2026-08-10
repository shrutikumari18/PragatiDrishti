import styles from './HeroSection.module.css'
import { useLanguage } from '../../../context/LanguageContext'

const STATS = [
    { value: '₹6,480', suffix: 'Cr', label: 'Public Funds Tracked' },
    { value: '3,200+', suffix: '', label: 'Active Projects Monitored' },
    { value: '52,000+', suffix: '', label: 'Citizen Reports Filed' },
    { value: '98%', suffix: '', label: 'Anomaly Detection Accuracy' },
]

const BARS = [
    { name: 'PMGSY Roads', pct: 82, color: '#4f7ef8' },
    { name: 'Jal Jeevan', pct: 76, color: '#22c55e' },
    { name: 'NREGA', pct: 61, color: '#f59e0b' },
    { name: 'Smart Cities', pct: 44, color: '#ef4444' },
]

export default function HeroSection({ onLogin, onSignup }) {
    const { t } = useLanguage()

    return (
        <section className={styles.hero}>
            <div className={styles.bgGrid} aria-hidden />
            <div className={styles.blob1} aria-hidden />
            <div className={styles.blob2} aria-hidden />

            <div className={styles.inner}>

                {/* LEFT */}
                <div className={styles.left}>
                    <div className={`${styles.badge} anim-fade-up`}>
                        <span className="live-dot" />
                        Live · India · FY 2025-26
                    </div>

                    <h1 className={`${styles.heading} anim-fade-up delay-1`}>
                        {t('hero.title1')}<br />
                        <em>{t('hero.title2')}</em><br />
                    </h1>

                    <p className={`${styles.sub} anim-fade-up delay-2`}>
                        {t('hero.subtitle')}
                    </p>

                    <div className={`${styles.actions} anim-fade-up delay-3`}>
                        <button className="btn btn-primary" onClick={onSignup}>
                            Get Started →
                        </button>
                    </div>

                    <div className={`${styles.stats} anim-fade-up delay-4`}>
                        {STATS.map((s) => (
                            <div key={s.label} className={styles.stat}>
                                <div className={styles.statVal}>
                                    {s.value}
                                    {s.suffix && <sup>{s.suffix}</sup>}
                                </div>
                                <div className={styles.statLbl}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT — Dashboard preview */}
                <div className={`${styles.right} anim-slide-r delay-2`}>
                    <div className={styles.card}>

                        <div className={styles.cardHd}>
                            <div className={styles.cardTitle}>Live Fund Overview · India</div>
                            <span className="badge badge-live"><span className="live-dot" />Live</span>
                        </div>

                        <div className={styles.miniGrid}>
                            <div className={styles.miniStat}>
                                <div className={styles.miniVal}>₹6,480Cr</div>
                                <div className={styles.miniLbl}>Total Allocated</div>
                            </div>
                            <div className={styles.miniStat}>
                                <div className={styles.miniVal}>71.4%</div>
                                <div className={styles.miniLbl}>Utilisation Rate</div>
                            </div>
                            <div className={styles.miniStat}>
                                <div className={styles.miniVal}>3,214</div>
                                <div className={styles.miniLbl}>Active Projects</div>
                            </div>
                            <div className={`${styles.miniStat} ${styles.miniAlert}`}>
                                <div className={styles.miniVal}>148</div>
                                <div className={styles.miniLbl}>AI Flagged</div>
                            </div>
                        </div>

                        <div className={styles.bars}>
                            {BARS.map((b) => (
                                <div key={b.name} className={styles.barRow}>
                                    <span className={styles.barLbl}>{b.name}</span>
                                    <div className={styles.barTrack}>
                                        <div
                                            className={styles.barFill}
                                            style={{ width: `${b.pct}%`, background: b.color }}
                                        />
                                    </div>
                                    <span className={styles.barPct}>{b.pct}%</span>
                                </div>
                            ))}
                        </div>

                        <div className={styles.alertStrip}>
                            <span className={styles.alertDot} />
                            <span className={styles.alertText}>
                                <strong>AI Alert:</strong> Nashik Road — 340% cost overrun flagged
                            </span>
                        </div>

                    </div>

                    <div className={styles.ring} aria-hidden />
                    <div className={styles.ring2} aria-hidden />
                </div>

            </div>
        </section>
    )
}