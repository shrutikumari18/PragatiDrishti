import styles from './CTASection.module.css'

export default function CTASection({ onLogin, onSignup }) {
    return (
        <section className={styles.section}>
            <div className={styles.bgGrid} aria-hidden />
            <div className={styles.blob} aria-hidden />

            <div className={styles.inner}>
                <div className={`${styles.badge} anim-fade-up`}>
                    <span className="live-dot" />
                    Live across India · FY 2025-26
                </div>

                <h2 className={`${styles.title} anim-fade-up delay-1`}>
                    Your taxes fund this country.<br />
                    You deserve to know <em>exactly</em> how.
                </h2>

                <p className={`${styles.sub} anim-fade-up delay-2`}>
                    PragatiDrishti is free for every citizen. No registration fees,
                    no paywalls, no hidden charges. Join over 52,000 citizens already
                    holding authorities accountable in their districts.
                </p>

                <div className={`${styles.actions} anim-fade-up delay-3`}>
                    <button className="btn btn-gold" onClick={onSignup}>
                        Create Free Account →
                    </button>
                    <button className="btn btn-outline-white" onClick={onLogin}>
                        Log In to Dashboard
                    </button>
                </div>

                <div className={`${styles.demoNote} anim-fade-up delay-4`}>
                    Demo credentials available —{' '}
                    <code>citizen@demo.com</code> · <code>authority@demo.com</code> · <code>admin@demo.com</code>
                    {' '}| Password: <code>demo123</code>
                </div>

                <div className={`${styles.statsRow} anim-fade-up delay-5`}>
                    <div className={styles.statItem}>
                        <div className={styles.statVal}>52,000+</div>
                        <div className={styles.statLbl}>Citizens registered</div>
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.statItem}>
                        <div className={styles.statVal}>₹6,480Cr</div>
                        <div className={styles.statLbl}>Funds tracked live</div>
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.statItem}>
                        <div className={styles.statVal}>148</div>
                        <div className={styles.statLbl}>Anomalies AI-flagged</div>
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.statItem}>
                        <div className={styles.statVal}>98%</div>
                        <div className={styles.statLbl}>Detection accuracy</div>
                    </div>
                </div>
            </div>
        </section>
    )
}