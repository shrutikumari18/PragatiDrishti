import styles from './UsersSection.module.css'

const USERS = [
    {
        avatar: '👤', role: 'For Citizens',
        title: 'Know Where Your Money Goes',
        desc: 'Track every government project in your neighbourhood, see how your tax money is actually spent, report infrastructure issues with photo evidence, file RTI applications in minutes, and receive live alerts when anomalies are detected near you.',
        features: ['Project Map', 'Photo Reports', 'RTI Filing', 'Live SMS Alerts', 'Budget Voting'],
    },
    {
        avatar: '🏛️', role: 'For Government Officers',
        title: 'Manage With Confidence',
        desc: 'Monitor project progress, contractor performance, and fund distribution across your jurisdiction in real time. AI-generated insights surface delays and overruns before they escalate. Respond to citizen RTI applications directly from the platform.',
        features: ['Project Monitor', 'Fund Tracker', 'Contractor Scores', 'RTI Response', 'AI Insights'],
    },
    {
        avatar: '📊', role: 'For NGOs & Researchers',
        title: 'Access the Data That Matters',
        desc: 'Access comprehensive, standardised open spending data via our public API. Conduct cross-scheme analysis, study governance outcomes, track contractor performance over time, and build accountability tools on top of our infrastructure.',
        features: ['Open Data API', 'CSV Export', 'Scheme Analytics', 'Contractor DB', 'Historical Data'],
    },
]

export default function UsersSection() {
    return (
        <section className={styles.section} id="users">
            <div className={styles.inner}>
                <div className={styles.hd}>
                    <div className="section-eyebrow" style={{ color: 'rgba(79,126,248,0.75)' }}>
                        Who It Is For
                    </div>
                    <h2 className={styles.title}>
                        Built for every stakeholder<br />
                        <span>in public accountability</span>
                    </h2>
                </div>

                <div className={styles.cards}>
                    {USERS.map((u, i) => (
                        <div
                            key={u.title}
                            className={`${styles.card} anim-fade-up`}
                            style={{ animationDelay: `${i * 0.13}s` }}
                        >
                            <div className={styles.avatar}>{u.avatar}</div>
                            <div className={styles.role}>{u.role}</div>
                            <h3 className={styles.cardTitle}>{u.title}</h3>
                            <p className={styles.cardDesc}>{u.desc}</p>
                            <div className={styles.features}>
                                {u.features.map((f) => (
                                    <span key={f} className={styles.feat}>{f}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}