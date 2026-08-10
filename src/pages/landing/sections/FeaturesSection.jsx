import styles from './FeaturesSection.module.css'

const FEATURES = [
    {
        icon: '💰', tag: 'Exclusive Feature',
        title: '5-Level Fund Flow Visualisation',
        desc: 'For the first time, citizens can watch public money move in real time — Central Finance Ministry → State Treasury → District Administration → Local Body → Project Execution Site. Every rupee traced, every gap exposed.',
    },
    {
        icon: '📍', tag: 'All 36 Districts',
        title: 'Geo-Tracked Project Monitoring',
        desc: 'An interactive satellite-view map shows every government-funded project in your constituency. Filter by scheme, contractor, budget, or completion status. See which projects are stalled, delayed, or artificially inflated.',
    },
    {
        icon: '📸', tag: '52,000+ Reports Filed',
        title: 'Citizen Photo Verification System',
        desc: 'Upload geo-tagged photos from the ground to verify — or challenge — official project completion records. Our AI cross-references your evidence with contractor submissions and escalates discrepancies automatically.',
    },
    {
        icon: '🤖', tag: '148 Anomalies This Quarter',
        title: 'AI-Powered Corruption Detection',
        desc: 'Our proprietary AI engine continuously scans spending patterns, contractor histories, and project timelines for red flags — cost overruns, no-tender renewals, stalled sites, and suspicious year-end spikes. Instant SMS + WhatsApp alerts sent to affected constituencies.',
    },
]

export default function FeaturesSection() {
    return (
        <section className={styles.section} id="features">
            <div className={styles.inner}>
                <div className={styles.hd}>
                    <div className="section-eyebrow">Key Features</div>
                    <h2 className="section-title">
                        Four pillars of<br />
                        <em>radical accountability</em>
                    </h2>
                    <p className="section-sub">
                        Each feature was designed to dismantle a specific barrier that has
                        kept public fund misuse invisible for decades.
                    </p>
                </div>

                <div className={styles.grid}>
                    {FEATURES.map((f, i) => (
                        <div
                            key={f.title}
                            className={`${styles.card} anim-fade-up`}
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div className={styles.iconWrap}>{f.icon}</div>
                            <div>
                                <h3 className={styles.cardTitle}>{f.title}</h3>
                                <p className={styles.cardDesc}>{f.desc}</p>
                                <span className={styles.tag}>{f.tag}</span>
                            </div>
                            <div className={styles.hoverBar} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}