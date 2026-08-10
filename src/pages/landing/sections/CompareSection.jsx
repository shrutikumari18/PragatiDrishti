import styles from './CompareSection.module.css'

const PLATFORMS = [
    {
        type: 'Existing Portal', name: 'PFMS', isUs: false,
        points: [
            { ok: false, text: 'Shows only fund releases — not actual utilisation' },
            { ok: false, text: 'No mechanism for citizen feedback or photo upload' },
            { ok: false, text: 'No alerts when anomalies are detected' },
            { ok: false, text: 'Bureaucratic interface — inaccessible to public' },
        ],
    },
    {
        type: 'Existing Portal', name: 'NREGASoft', isUs: false,
        points: [
            { ok: false, text: 'Covers only NREGA — all other schemes excluded' },
            { ok: false, text: 'Raw data tables — zero visual analytics' },
            { ok: false, text: 'No AI-powered corruption detection' },
            { ok: false, text: 'No mobile-first or multilingual experience' },
        ],
    },
    {
        type: 'Existing Portal', name: 'State Govt Portals', isUs: false,
        points: [
            { ok: false, text: 'English-only — inaccessible to rural citizens' },
            { ok: false, text: 'No geo-mapped project tracking' },
            { ok: false, text: 'Data updated weeks or months late' },
            { ok: false, text: 'No integration with RTI or complaints system' },
        ],
    },
    {
        type: 'Our Platform', name: 'PragatiDrishti', isUs: true,
        points: [
            { ok: true, text: 'All 50+ schemes · Live data · 5-level fund flow' },
            { ok: true, text: 'Citizen photo verification + AI anomaly detection' },
            { ok: true, text: 'Hindi, Marathi & English · Simple for every citizen' },
            { ok: true, text: 'SMS + WhatsApp alerts · RTI filing built-in' },
        ],
    },
]

export default function CompareSection({ onSignup }) {
    return (
        <section className={styles.section} id="compare">
            <div className={styles.inner}>
                <div className={styles.hd}>
                    <div className="section-eyebrow">Why PragatiDrishti</div>
                    <h2 className="section-title">
                        What existing platforms miss.<br />
                        <em>What we fix.</em>
                    </h2>
                </div>

                <div className={styles.grid}>
                    {PLATFORMS.map((p, i) => (
                        <div
                            key={p.name}
                            className={`${styles.card} ${p.isUs ? styles.us : ''} anim-fade-up`}
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div className={styles.cardHd}>
                                <div className={styles.type}>{p.type}</div>
                                <div className={styles.name}>{p.name}</div>
                                {p.isUs && <div className={styles.newBadge}>✦ 2026</div>}
                            </div>
                            <div className={styles.cardBd}>
                                {p.points.map((pt) => (
                                    <div key={pt.text} className={styles.point}>
                                        <span className={pt.ok ? styles.check : styles.cross}>
                                            {pt.ok ? '✓' : '✗'}
                                        </span>
                                        <span className={styles.pointText}>{pt.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <p className={styles.ctaText}>Ready to experience the difference?</p>
                    <button className="btn btn-primary" onClick={onSignup}>
                        Start Tracking Free →
                    </button>
                </div>
            </div>
        </section>
    )
}