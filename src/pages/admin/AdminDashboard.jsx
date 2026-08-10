import { useAuth } from '../../hooks/useAuth'
import styles from './AdminDashboard.module.css'

const KPI = [
    { icon: '👥', label: 'Total Users', value: '12,840', color: '#1e4a80', bg: '#e6edf8' },
    { icon: '📋', label: 'All Projects', value: '1,847', color: '#157a4e', bg: '#e4f5ec' },
    { icon: '🚨', label: 'AI Alerts', value: '124', color: '#be3223', bg: '#fdf0ee' },
    { icon: '📸', label: 'Citizen Reports', value: '38,920', color: '#c97010', bg: '#fef4e6' },
]

const ALERTS = [
    { icon: '🚨', severity: 'critical', title: '340% Cost Overrun — Nashik Road Widening', time: '4h ago', type: 'r' },
    { icon: '🔄', severity: 'critical', title: 'No-Tender Contract Renewal — Amravati Bridge', time: '1d ago', type: 'r' },
    { icon: '⏸️', severity: 'high', title: 'Project Stalled 6 Months — Nagpur Drainage', time: '2d ago', type: 'o' },
    { icon: '📈', severity: 'high', title: 'Suspicious Oct Spending Spike — All Maharashtra', time: '3d ago', type: 'o' },
    { icon: '✅', severity: 'resolved', title: 'Kolhapur School Verified Complete by 14 Citizens', time: '3d ago', type: 'g' },
]

const USERS = [
    { name: 'Ramesh Kumar', role: 'CITIZEN', district: 'Pune', joined: 'Today', status: 'active' },
    { name: 'Priya Sharma', role: 'GOVERNMENT', dept: 'PWD Nashik', joined: 'Yesterday', status: 'active' },
    { name: 'Anita Singh', role: 'CITIZEN', district: 'Nagpur', joined: '2 days ago', status: 'active' },
    { name: 'Suresh Patil', role: 'GOVERNMENT', dept: 'NMC', joined: '3 days ago', status: 'pending' },
]

const ROLE_COLOR = {
    CITIZEN: { bg: '#e6edf8', color: '#1e4a80' },
    GOVERNMENT: { bg: '#e4f5ec', color: '#157a4e' },
    ADMIN: { bg: '#f5edd6', color: '#9a7c2e' },
}

export default function AdminDashboard() {
    const { user, logout } = useAuth()

    return (
        <div className={styles.page}>

            <header className={styles.header}>
                <div className={styles.logo}>
                    <div className={styles.emblem}>N</div>
                    <div>
                        <div className={styles.logoName}>Nagar<em>Drishti</em></div>
                        <div className={styles.logoSub}>Admin Panel</div>
                    </div>
                </div>
                <div className={styles.headerRight}>
                    <div className={styles.livePill}><span className={styles.liveDot} />LIVE</div>
                    <div className={styles.userChip}>
                        <span>⚙️</span>
                        <span className={styles.userName}>{user?.name || 'Admin'}</span>
                    </div>
                    <button className={styles.logoutBtn} onClick={logout}>Log Out</button>
                </div>
            </header>

            <div className={styles.layout}>
                <aside className={styles.sidebar}>
                    <div className={styles.sbSection}>Platform</div>
                    <div className={`${styles.sbItem} ${styles.active}`}><span>📊</span>Dashboard</div>
                    <div className={styles.sbItem}><span>👥</span>User Management</div>
                    <div className={styles.sbItem}><span>📈</span>System Analytics</div>

                    <div className={styles.sbSection}>Monitoring</div>
                    <div className={styles.sbItem}><span>🤖</span>AI Alerts<span className={styles.sbBadge}>4</span></div>
                    <div className={styles.sbItem}><span>📋</span>All Projects</div>
                    <div className={styles.sbItem}><span>🏗️</span>Contractor DB</div>

                    <div className={styles.sbSection}>Data</div>
                    <div className={styles.sbItem}><span>📄</span>Generate Reports</div>
                    <div className={styles.sbItem}><span>🔓</span>API Management</div>
                    <div className={styles.sbItem}><span>⚙️</span>System Settings</div>
                </aside>

                <main className={styles.content}>
                    <div className={styles.pageHd}>
                        <div>
                            <h1 className={styles.pageTitle}>Admin Dashboard</h1>
                            <p className={styles.pageSub}>Full platform overview · Maharashtra · FY 2024-25</p>
                        </div>
                        <div className={styles.pageActions}>
                            <button className={styles.btnSm}>📥 Export</button>
                            <button className={styles.btnSm}>📄 Report</button>
                            <button className={styles.btnGold}>+ Add User</button>
                        </div>
                    </div>

                    {/* KPIs */}
                    <div className={styles.kpiGrid}>
                        {KPI.map((k) => (
                            <div key={k.label} className={styles.kpiCard}>
                                <div className={styles.kpiIco} style={{ background: k.bg }}>{k.icon}</div>
                                <div className={styles.kpiVal}>{k.value}</div>
                                <div className={styles.kpiLbl}>{k.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.twoCol}>

                        {/* AI Alerts */}
                        <div className={styles.card}>
                            <div className={styles.cardHd}>
                                <span className={styles.cardTitle}>🤖 AI Alerts</span>
                                <span className={styles.alertCount}>4 active</span>
                            </div>
                            <div className={styles.cardBd}>
                                {ALERTS.map((a) => (
                                    <div key={a.title} className={styles.alertItem}>
                                        <div className={`${styles.alertIco} ${styles[`ico${a.type}`]}`}>
                                            {a.icon}
                                        </div>
                                        <div className={styles.alertBody}>
                                            <div className={styles.alertTitle}>{a.title}</div>
                                            <div className={styles.alertMeta}>
                                                <span className={`${styles.sev} ${styles[`sev${a.severity}`]}`}>
                                                    {a.severity}
                                                </span>
                                                <span className={styles.alertTime}>{a.time}</span>
                                            </div>
                                        </div>
                                        <button className={styles.alertAction}>Review →</button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Users */}
                        <div className={styles.card}>
                            <div className={styles.cardHd}>
                                <span className={styles.cardTitle}>👥 Recent Registrations</span>
                                <button className={styles.cardLink}>View All →</button>
                            </div>
                            <div className={styles.cardBd}>
                                {USERS.map((u) => {
                                    const rc = ROLE_COLOR[u.role]
                                    return (
                                        <div key={u.name} className={styles.userRow}>
                                            <div className={styles.userAvatar}>
                                                {u.role === 'CITIZEN' ? '👤' : '🏛️'}
                                            </div>
                                            <div className={styles.userInfo}>
                                                <div className={styles.userName2}>{u.name}</div>
                                                <div className={styles.userMeta}>
                                                    {u.district || u.dept} · {u.joined}
                                                </div>
                                            </div>
                                            <div className={styles.userRight}>
                                                <span
                                                    className={styles.rolePill}
                                                    style={{ background: rc.bg, color: rc.color }}
                                                >
                                                    {u.role}
                                                </span>
                                                <span
                                                    className={styles.statusDot}
                                                    style={{
                                                        background: u.status === 'active' ? '#157a4e' : '#c97010',
                                                    }}
                                                    title={u.status}
                                                />
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                    </div>

                    {/* System Health */}
                    <div className={styles.card} style={{ marginBottom: 0 }}>
                        <div className={styles.cardHd}>
                            <span className={styles.cardTitle}>⚙️ System Health</span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--green)', fontWeight: 700 }}>
                                All systems operational
                            </span>
                        </div>
                        <div className={styles.cardBd}>
                            <div className={styles.healthGrid}>
                                {[
                                    { label: 'API Response', val: '98ms', ok: true },
                                    { label: 'AI Engine', val: 'Online', ok: true },
                                    { label: 'PFMS Sync', val: 'Live', ok: true },
                                    { label: 'SMS Gateway', val: 'Active', ok: true },
                                    { label: 'DB Uptime', val: '99.9%', ok: true },
                                    { label: 'Data Freshness', val: '3 min', ok: true },
                                ].map((h) => (
                                    <div key={h.label} className={styles.healthItem}>
                                        <span className={styles.healthDot} style={{ background: h.ok ? '#157a4e' : '#be3223' }} />
                                        <span className={styles.healthLabel}>{h.label}</span>
                                        <span className={styles.healthVal}>{h.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    )
}