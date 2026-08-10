import styles from './ProblemsSection.module.css'

const PROBLEMS = [
    {
        num: '01', accent: '#ef4444',
        icon: '🔒',
        title: 'No Visibility Into Public Spending',
        desc: 'Citizens have no way to track how government funds move from the Finance Ministry to their local roads, schools, and hospitals. By the time annual reports are published, crores have already been misallocated.',
    },
    {
        num: '02', accent: '#f59e0b',
        icon: '💸',
        title: 'Corruption Thrives in Opacity',
        desc: 'Without real-time monitoring, contractors overbill, delay projects deliberately, and divert funds with minimal risk of detection. Poor construction quality and ghost projects have become the norm.',
    },
    {
        num: '03', accent: '#4f7ef8',
        icon: '🚫',
        title: 'Citizens Have No Platform to Act',
        desc: 'Existing government portals like PFMS and NREGASoft are designed for officers — not citizens. English-only interfaces, raw data tables, and zero feedback mechanisms leave the public completely powerless.',
    },
]

export default function ProblemsSection() {
    return (
        <section className={styles.section} id="problems">
            <div className={styles.inner}>
                <div className={styles.hd}>
                    <div className="section-eyebrow" style={{ color: 'rgba(79,126,248,0.8)' }}>
                        The Problem
                    </div>
                    <h2 className={styles.title}>
                        Why crores of public funds<br />
                        <span>go unaccounted every year</span>
                    </h2>
                    <p className={styles.sub}>
                        Three systemic failures that cost Indian taxpayers billions annually
                        — and leave citizens with no recourse.
                    </p>
                </div>

                <div className={styles.cards}>
                    {PROBLEMS.map((p, i) => (
                        <div
                            key={p.num}
                            className={`${styles.card} anim-fade-up`}
                            style={{ animationDelay: `${i * 0.13}s`, '--acc': p.accent }}
                        >
                            <div className={styles.topLine} />
                            <div className={styles.num}>{p.num}</div>
                            <span className={styles.icon}>{p.icon}</span>
                            <h3 className={styles.cardTitle}>{p.title}</h3>
                            <p className={styles.cardDesc}>{p.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}