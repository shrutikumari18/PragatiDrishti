import styles from './TrustBar.module.css'

const ITEMS = [
    'PFMS Portal', 'NREGASoft', 'Jal Jeevan Mission',
    'Smart Cities SPV', 'DigiLocker', 'e-Procurement Portal',
]

export default function TrustBar() {
    return (
        <div className={styles.bar}>
            <div className={styles.inner}>
                <span className={styles.label}>Integrated with</span>
                <div className={styles.logos}>
                    {ITEMS.map((item) => (
                        <div key={item} className={styles.logo}>{item}</div>
                    ))}
                </div>
            </div>
        </div>
    )
}