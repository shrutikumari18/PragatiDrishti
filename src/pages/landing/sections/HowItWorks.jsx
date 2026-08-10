import styles from './HowItWorks.module.css'

const STEPS = [
    {
        icon: '🏛️',
        title: 'Government Data Ingested',
        desc: 'PFMS, NREGASoft, state finance portals, and project management systems connect via secure API. Fund releases and project updates sync automatically — no manual entry, no delays.',
    },
    {
        icon: '🤖',
        title: 'AI Scans for Anomalies',
        desc: 'Every transaction, contractor record, and project timeline is scanned in real time for red flags — unusual cost spikes, repeated no-tender renewals, suspicious dormancy periods, and inflated bills.',
    },
    {
        icon: '📲',
        title: 'Citizens & Officers Alerted',
        desc: 'When anomalies are detected, SMS, WhatsApp, and in-app push notifications are sent instantly to citizens in the affected constituency and the relevant oversight authority.',
    },
    {
        icon: '📸',
        title: 'Ground Truth Verified',
        desc: 'Citizens upload geo-tagged photo and video evidence. Our AI cross-references this with official records and contractor submissions, then files a structured escalation report automatically.',
    },
]

export default function HowItWorks() {
    return (
        <section className={styles.section} id="how">
            <div className={styles.inner}>
                <div className={styles.hd}>
                    <div className="section-eyebrow">How It Works</div>
                    <h2 className="section-title">
                        From budget allocation<br />
                        <em>to citizen verification</em>
                    </h2>
                </div>

                <div className={styles.steps}>
                    <div className={styles.connector} />
                    {STEPS.map((s, i) => (
                        <div
                            key={s.title}
                            className={`${styles.step} anim-fade-up`}
                            style={{ animationDelay: `${i * 0.12}s` }}
                        >
                            <div className={styles.stepNum}>
                                <span className={styles.stepIcon}>{s.icon}</span>
                                <span className={styles.stepIdx}>0{i + 1}</span>
                            </div>
                            <h3 className={styles.stepTitle}>{s.title}</h3>
                            <p className={styles.stepDesc}>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}