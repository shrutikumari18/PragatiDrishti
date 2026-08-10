import styles from './CivicHero.module.css'

const BADGES = [
    { icon: '🛡️', name: 'Watchdog', desc: '10 reports', earned: true },
    { icon: '✅', name: 'Fact checker', desc: '5 verified', earned: true },
    { icon: '⭐', name: 'RTI warrior', desc: '5 RTIs', earned: true },
    { icon: '📍', name: 'Field reporter', desc: 'GPS photo', earned: true },
    { icon: '🔒', name: 'Whistleblower', desc: '1 tip verified', earned: false },
    { icon: '📊', name: 'Data analyst', desc: 'Export 10x', earned: false },
]

const MISSIONS = [
    {
        title: 'Report 3 issues this week',
        xp: '+150 XP',
        progress: 3, total: 3,
        done: true,
        desc: 'Completed! 3/3 reports submitted',
    },
    {
        title: 'Verify 5 nearby project statuses',
        xp: '+200 XP',
        progress: 3, total: 5,
        done: false,
        desc: 'Visit and photograph 5 projects near you',
    },
    {
        title: 'File your first RTI application',
        xp: '+300 XP',
        progress: 0, total: 1,
        done: false,
        desc: 'Use the RTI assistant to file a complaint',
    },
]

const LEADERBOARD = [
    { rank: 1, initials: 'RK', name: 'Rohit K.', xp: 4820, isYou: false },
    { rank: 2, initials: 'AM', name: 'Anjali M.', xp: 4210, isYou: false },
    { rank: 3, initials: 'VS', name: 'Vinay S.', xp: 3990, isYou: false },
    { rank: 4, initials: 'PS', name: 'You', xp: 2840, isYou: true },
    { rank: 5, initials: 'MG', name: 'Meena G.', xp: 2610, isYou: false },
    { rank: 6, initials: 'NK', name: 'Naveen K.', xp: 2480, isYou: false },
    { rank: 7, initials: 'PD', name: 'Pooja D.', xp: 2110, isYou: false },
]

export default function CivicHero({ user }) {
    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'CI'

    const currentXP = 2840
    const nextXP = 4200
    const pct = Math.round((currentXP / nextXP) * 100)

    return (
        <div className={styles.page}>

            {/* Header */}
            <div className={styles.hd}>
                <div>
                    <h2 className={styles.title}>Civic Hero Rewards</h2>
                    <p className={styles.sub}>
                        Earn XP and badges for participating in government accountability
                    </p>
                </div>
                <span className={styles.seasonBadge}>Season 3 active</span>
            </div>

            <div className={styles.grid}>

                {/* LEFT — Profile */}
                <div className={styles.profileCol}>
                    <div className={styles.avatarBig}>{initials}</div>
                    <div className={styles.userName}>{user?.name || 'Citizen'}</div>
                    <div className={styles.userSub}>{user?.district || 'Pune'} · Civic Champion</div>

                    <div className={styles.levelBadge}>
                        ⭐ Level 12 — Champion
                    </div>

                    <div className={styles.xpRow}>
                        <span>{currentXP.toLocaleString()} XP</span>
                        <span>Next: {nextXP.toLocaleString()} XP</span>
                    </div>
                    <div className={styles.xpTrack}>
                        <div className={styles.xpFill} style={{ width: `${pct}%` }} />
                    </div>

                    <div className={styles.statsTitle}>Your stats</div>
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statVal} style={{ color: '#4f7ef8' }}>42</div>
                            <div className={styles.statLbl}>Reports filed</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statVal} style={{ color: '#16a34a' }}>18</div>
                            <div className={styles.statLbl}>Verified true</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statVal}>8</div>
                            <div className={styles.statLbl}>RTIs filed</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statVal} style={{ color: '#c97010' }}>₹2.4L</div>
                            <div className={styles.statLbl}>Fraud caught</div>
                        </div>
                    </div>
                </div>

                {/* CENTER — Badges + Missions */}
                <div className={styles.centerCol}>

                    <div className={styles.section}>
                        <div className={styles.sectionTitle}>Badges earned</div>
                        <div className={styles.badgesGrid}>
                            {BADGES.map((b) => (
                                <div
                                    key={b.name}
                                    className={`${styles.badgeCard} ${b.earned ? styles.badgeEarned : styles.badgeLocked}`}
                                >
                                    <div className={styles.badgeIcon}>{b.icon}</div>
                                    <div className={styles.badgeName}>{b.name}</div>
                                    <div className={styles.badgeDesc}>{b.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.section}>
                        <div className={styles.sectionTitle}>Active missions</div>
                        <div className={styles.missions}>
                            {MISSIONS.map((m) => (
                                <div
                                    key={m.title}
                                    className={`${styles.missionCard} ${m.done ? styles.missionDone : ''}`}
                                >
                                    <div className={styles.missionTop}>
                                        <span className={styles.missionTitle}>{m.title}</span>
                                        <span className={styles.missionXp}>{m.xp}</span>
                                    </div>
                                    <div className={styles.missionDesc}>{m.desc}</div>
                                    {!m.done && (
                                        <>
                                            <div className={styles.missionTrack}>
                                                <div
                                                    className={styles.missionFill}
                                                    style={{ width: `${(m.progress / m.total) * 100}%` }}
                                                />
                                            </div>
                                            <div className={styles.missionProgress}>
                                                {m.progress} of {m.total} done
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT — Leaderboard */}
                <div className={styles.rightCol}>
                    <div className={styles.section}>
                        <div className={styles.sectionTitle}>District leaderboard</div>
                        <div className={styles.leaderboard}>
                            {LEADERBOARD.map((row) => (
                                <div
                                    key={row.rank}
                                    className={`${styles.lbRow} ${row.isYou ? styles.lbYou : ''}`}
                                >
                                    <span className={styles.lbRank}>{row.rank}</span>
                                    <div className={styles.lbAvatar}>{row.initials}</div>
                                    <span className={`${styles.lbName} ${row.isYou ? styles.lbNameYou : ''}`}>
                                        {row.name}
                                    </span>
                                    <span className={`${styles.lbXp} ${row.isYou ? styles.lbXpYou : ''}`}>
                                        {row.xp.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className={styles.rewardNote}>
                            <div className={styles.rewardTitle}>Top 3 get rewarded</div>
                            <div className={styles.rewardDesc}>
                                District winner gets Certificate of Civic Excellence + featured on portal homepage
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}