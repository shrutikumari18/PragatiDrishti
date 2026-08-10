import styles from './LandingFooter.module.css'

export default function LandingFooter() {
    return (
        <footer className={styles.footer} style={{ background: '#0f172a', padding: '3rem 1rem', color: '#cbd5e1', textAlign: 'center' }}>
            <div className={styles.brand} style={{ marginBottom: '1.5rem' }}>
                <div className={styles.logo} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <div className={styles.emblem} style={{ background: '#3b82f6', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>P</div>
                    <div>
                        <div className={styles.logoName} style={{ color: 'white', fontSize: '1.25rem', fontWeight: 700 }}>
                            Pragati<em>Drishti</em>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Contact Us</h3>
                <p>Email: support@pragatidrishti.gov.in</p>
                <p>Helpline: 1800-11-2233 (Toll Free)</p>
                <p>Address: NDCC-II Building, Jai Singh Road, New Delhi 110001</p>
            </div>
            <div style={{ borderTop: '1px solid #334155', paddingTop: '1.5rem', fontSize: '0.85rem' }}>
                <span className={styles.copy}>
                    © 2026 PragatiDrishti. All rights reserved.
                </span>
            </div>
        </footer>
    )
}