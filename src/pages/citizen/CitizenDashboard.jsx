import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useData } from '../../context/DataContext'
import PragatiMeter from './PragatiMeter'
import CivicHero from './CivicHero'
import ImageUpload from '../../components/ImageUpload'
import styles from './CitizenDashboard.module.css'

const QUICK_STATS = [
    { icon: '📍', label: 'Projects Near You', value: '24', color: '#1e4a80', bg: '#e6edf8', delta: '+3 this week' },
    { icon: '📸', label: 'Your Reports', value: '3', color: '#157a4e', bg: '#dcfce7', delta: '1 verified' },
    { icon: '📝', label: 'RTI Applications', value: '1', color: '#c97010', bg: '#fef3c7', delta: 'Response pending' },
    { icon: '🔔', label: 'Active Alerts', value: '5', color: '#be3223', bg: '#fee2e2', delta: '2 new today' },
]

const NEARBY_PROJECTS = [
    { name: 'Hadapsar–Fursungi Road', scheme: 'PMGSY', status: 'on-track', pct: 79, budget: '₹12.4Cr' },
    { name: 'Wakad Water Pipeline', scheme: 'Jal Jeevan', status: 'delayed', pct: 55, budget: '₹5.6Cr' },
    { name: 'Pimpri School Building', scheme: 'Samagra', status: 'on-track', pct: 92, budget: '₹3.2Cr' },
    { name: 'Kothrud Drainage Work', scheme: 'Smart City', status: 'flagged', pct: 18, budget: '₹8.1Cr' },
]

const STATUS_MAP = {
    'on-track': { label: 'On Track', color: '#15803d', bg: '#dcfce7' },
    'delayed': { label: 'Delayed', color: '#c97010', bg: '#fef3c7' },
    'flagged': { label: '🚨 Flagged', color: '#be3223', bg: '#fee2e2' },
}

const RECENT_ALERTS = [
    { icon: '🚨', type: 'r', title: '340% Cost Overrun — Nashik Road', time: '4 hours ago' },
    { icon: '⏸️', type: 'o', title: 'Project Stalled — Nagpur Drainage', time: '2 days ago' },
    { icon: '✅', type: 'g', title: 'Kolhapur School — Verified Complete', time: '3 days ago' },
]

const SIDEBAR_ITEMS = [
    {
        section: 'Overview',
        items: [
            { icon: '🏠', label: 'Dashboard', id: 'dashboard' },
            { icon: '📊', label: 'PragatiMeter', id: 'pragati', badge: 'New' },
            { icon: '🏆', label: 'Civic Hero', id: 'civic', badge: 'New' },
        ],
    },
    {
        section: 'My Area',
        items: [
            { icon: '📍', label: 'Nearby Projects', id: 'projects' },
            { icon: '📋', label: 'Browse Schemes', id: 'schemes' },
        ],
    },
    {
        section: 'My Activity',
        items: [
            { icon: '📸', label: 'Provide Feedback', id: 'report' },
            { icon: '📁', label: 'My Reports', id: 'myreports' },
        ],
    },
    {
        section: 'Rights & Support',
        items: [
            { icon: '📝', label: 'File RTI', id: 'rti' },
            { icon: '⚠️', label: 'File Complaint', id: 'complaint' },
            { icon: '🤖', label: 'NyayBot Assistant', id: 'nyaybot', badge: 'AI' },
            { icon: '📲', label: 'Alert Settings', id: 'alerts' },
        ],
    },
]

export default function CitizenDashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [activePage, setPage] = useState('dashboard')
    const [sidebarOpen, setSidebar] = useState(true)
    const [profileOpen, setProfile] = useState(false)
    const profileRef = useRef(null)

    // Close profile dropdown on outside click
    useEffect(() => {
        const fn = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfile(false)
            }
        }
        document.addEventListener('mousedown', fn)
        return () => document.removeEventListener('mousedown', fn)
    }, [])

    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'CI'

    const renderContent = () => {
        if (activePage === 'pragati') return <PragatiMeter />
        if (activePage === 'civic') return <CivicHero user={user} />
        if (activePage === 'nyaybot') return <NyayBot />
        if (activePage === 'projects') return <ProjectsView user={user} />
        if (activePage === 'report') return <FeedbackForm user={user} />
        if (activePage === 'myreports') return <MyReports user={user} />
        if (activePage === 'schemes') return <SchemesView />
        if (activePage === 'rti') return <RTIForm />
        if (activePage === 'complaint') return <ComplaintForm />
        if (activePage === 'alerts') return <AlertSettings />
        return <MainDashboard user={user} setPage={setPage} />
    }

    return (
        <div className={styles.page}>

            {/* ── NAVBAR ── */}
            <header className={styles.header}>
                <div className={styles.hLeft}>
                    {/* Hamburger */}
                    <button
                        className={styles.hamburger}
                        onClick={() => setSidebar(v => !v)}
                        aria-label="Toggle sidebar"
                    >
                        <span className={`${styles.hLine} ${sidebarOpen ? styles.hOpen : ''}`} />
                        <span className={`${styles.hLine} ${sidebarOpen ? styles.hOpen : ''}`} />
                        <span className={`${styles.hLine} ${sidebarOpen ? styles.hOpen : ''}`} />
                    </button>

                    {/* Logo */}
                    <div className={styles.logo} onClick={() => navigate('/')}>
                        <div className={styles.emblem}>
                            <span className={styles.emblemInner}>प्र</span>
                        </div>
                        <div>
                            <div className={styles.logoName}>Pragati<em>Drishti</em></div>
                            <div className={styles.logoSub}>जन निगरानी · Public Oversight</div>
                        </div>
                    </div>
                </div>

                {/* Nav links */}
                <nav className={styles.navLinks}>
                    <button
                        className={`${styles.navLink} ${activePage === 'dashboard' ? styles.navActive : ''}`}
                        onClick={() => setPage('dashboard')}
                    >
                        Home
                    </button>
                    <button
                        className={`${styles.navLink} ${activePage === 'nyaybot' ? styles.navActive : ''}`}
                        onClick={() => setPage('nyaybot')}
                    >
                        NyayBot <span className={styles.aiBadge}>AI</span>
                    </button>
                    <button className={styles.navLink}>About</button>
                </nav>

                <div className={styles.hRight}>
                    <div className={styles.livePill}>
                        <span className={styles.liveDot} /> LIVE
                    </div>

                    <select className={styles.hSelect} value={user?.state || 'State'} readOnly>
                        <option value={user?.state || 'State'}>{user?.state || 'State'}</option>
                        <option value="All India">All India</option>
                    </select>

                    {/* Profile dropdown */}
                    <div className={styles.profileWrap} ref={profileRef}>
                        <button
                            className={styles.profileBtn}
                            onClick={() => setProfile(v => !v)}
                        >
                            <div className={styles.avatarCircle}>{initials}</div>
                            <span className={styles.profileName}>{user?.name?.split(' ')[0] || 'Citizen'}</span>
                            <span className={`${styles.chevron} ${profileOpen ? styles.chevronUp : ''}`}>▾</span>
                        </button>

                        {profileOpen && (
                            <div className={styles.profileDropdown}>
                                <div className={styles.dropHeader}>
                                    <div className={styles.dropAvatar}>{initials}</div>
                                    <div>
                                        <div className={styles.dropName}>{user?.name || 'Citizen'}</div>
                                        <div className={styles.dropEmail}>{user?.email || 'citizen@demo.com'}</div>
                                    </div>
                                </div>
                                <div className={styles.dropDivider} />
                                <button className={styles.dropItem} onClick={() => navigate('/profile')}>
                                    🏆 My Civic Profile
                                </button>
                                <button className={styles.dropItem} onClick={() => { setProfile(false); setPage('report') }}>
                                    📸 Provide Feedback
                                </button>
                                <button className={styles.dropItem} onClick={() => navigate('/leaderboard')}>
                                    📊 Leaderboard
                                </button>
                                <button className={styles.dropItem}>
                                    ⚙️ Account Settings
                                </button>
                                <button className={styles.dropItem}>
                                    📲 Alert Preferences
                                </button>
                                <button className={styles.dropItem}>
                                    🌐 Language · हिन्दी
                                </button>
                                <div className={styles.dropDivider} />
                                <button
                                    className={`${styles.dropItem} ${styles.dropLogout}`}
                                    onClick={() => { setProfile(false); logout() }}
                                >
                                    🚪 Log Out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* ── BODY ── */}
            <div className={styles.body}>

                {/* SIDEBAR */}
                <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}>
                    {SIDEBAR_ITEMS.map((group) => (
                        <div key={group.section}>
                            <div className={styles.sbSection}>{group.section}</div>
                            {group.items.map((item) => (
                                <button
                                    key={item.id}
                                    className={`${styles.sbItem} ${activePage === item.id ? styles.sbActive : ''}`}
                                    onClick={() => setPage(item.id)}
                                >
                                    <span className={styles.sbIcon}>{item.icon}</span>
                                    <span className={styles.sbLabel}>{item.label}</span>
                                    {item.badge && (
                                        <span className={styles.sbBadge}>{item.badge}</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    ))}
                </aside>

                {/* CONTENT */}
                <main className={`${styles.content} ${!sidebarOpen ? styles.contentFull : ''}`}>
                    {renderContent()}
                </main>
            </div>
        </div>
    )
}

/* ═══ NYAYBOT PAGE ═══ */
const QUICK_QUESTIONS = [
    'RTI कैसे दाखिल करें?',
    'What is PMGSY scheme?',
    'How to file a corruption complaint?',
    'मेरे क्षेत्र की योजनाएं कौन सी हैं?',
]

function NyayBot() {
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            text: 'नमस्ते! मैं NyayBot हूँ — आपका AI सहायक। मैं आपको RTI दाखिल करने, शिकायतें दर्ज करने, सरकारी योजनाओं को समझने और आपके अधिकारों की जानकारी देने में मदद कर सकता हूँ।\n\nHello! I\'m NyayBot — your AI civic assistant. Ask me anything about RTI, government schemes, your rights, or how to file complaints.',
        },
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = async (text) => {
        if (!text.trim()) return
        const userMsg = text.trim()
        setInput('')
        setMessages(prev => [...prev, { role: 'user', text: userMsg }])
        setLoading(true)

        // Simulate AI response
        await new Promise(r => setTimeout(r, 1200))
        const replies = {
            'rti': 'RTI (Right to Information) दाखिल करने के लिए:\n1. RTI application form भरें\n2. ₹10 का court fee stamp लगाएं\n3. संबंधित Public Information Officer को भेजें\n4. 30 दिनों में जवाब मिलना चाहिए\n\nआप PragatiDrishti के RTI Assistant से online भी file कर सकते हैं!',
            'pmgsy': 'PMGSY (Pradhan Mantri Gram Sadak Yojana) is a centrally sponsored scheme to provide all-weather road connectivity to unconnected rural habitations. It covers:\n• Villages with 500+ population (250+ in hilly/tribal areas)\n• Construction of new roads and upgradation of existing roads\n• Quality monitoring through National Quality Monitors',
            'complaint': 'To file a corruption complaint:\n1. Collect evidence (photos, documents, witnesses)\n2. File on PragatiDrishti with geo-tagged photos\n3. Our AI cross-references with official records\n4. Complaint is escalated to vigilance department\n5. You get SMS updates on the status',
            'default': 'मैं इस सवाल का जवाब ढूंढ रहा हूँ। PragatiDrishti platform पर आप सरकारी योजनाओं की जानकारी, fund tracking, और RTI filing की सुविधा पा सकते हैं। क्या आप किसी specific scheme या process के बारे में जानना चाहते हैं?',
        }

        const key = userMsg.toLowerCase().includes('rti') ? 'rti'
            : userMsg.toLowerCase().includes('pmgsy') ? 'pmgsy'
                : userMsg.toLowerCase().includes('complaint') || userMsg.toLowerCase().includes('corruption') ? 'complaint'
                    : 'default'

        setMessages(prev => [...prev, { role: 'bot', text: replies[key] }])
        setLoading(false)
    }

    return (
        <div className={styles.nyayPage}>
            {/* Header */}
            <div className={styles.nyayHd}>
                <div className={styles.nyayAvatar}>🤖</div>
                <div>
                    <div className={styles.nyayTitle}>
                        NyayBot
                        <span className={styles.nyayAiBadge}>AI Assistant</span>
                    </div>
                    <div className={styles.nyaySub}>
                        Your civic rights guide — RTI · Complaints · Schemes · Government Info
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className={styles.nyayMessages}>
                {messages.map((m, i) => (
                    <div key={i} className={`${styles.nyayMsg} ${m.role === 'user' ? styles.nyayUser : styles.nyayBot}`}>
                        {m.role === 'bot' && <div className={styles.nyayBotIco}>🤖</div>}
                        <div className={styles.nyayBubble}>
                            {m.text.split('\n').map((line, j) => (
                                <span key={j}>{line}<br /></span>
                            ))}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className={`${styles.nyayMsg} ${styles.nyayBot}`}>
                        <div className={styles.nyayBotIco}>🤖</div>
                        <div className={styles.nyayTyping}>
                            <span /><span /><span />
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Quick questions */}
            <div className={styles.nyayQuick}>
                {QUICK_QUESTIONS.map(q => (
                    <button key={q} className={styles.nyayQBtn} onClick={() => sendMessage(q)}>
                        {q}
                    </button>
                ))}
            </div>

            {/* Input */}
            <div className={styles.nyayInputRow}>
                <input
                    className={styles.nyayInput}
                    placeholder="अपना सवाल पूछें · Ask your question..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                />
                <button
                    className={styles.nyaySendBtn}
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || loading}
                >
                    ➤
                </button>
            </div>
        </div>
    )
}
/* ═══ MAIN DASHBOARD CONTENT ═══ */
function MainDashboard({ user, setPage }) {
    const navigate = useNavigate()
    const { projects } = useData()

    const selectedDistrict = user?.district || 'District'
    const selectedState = user?.state || 'State'
    const filteredProjects = projects.filter(p => p.district === selectedDistrict && p.state === selectedState)

    return (
        <div className={styles.mainContent}>

            {/* Page header */}
            <div className={styles.pageHd}>
                <div>
                    <h1 className={styles.pageTitle}>
                        Welcome back, {user?.name?.split(' ')[0] || 'Citizen'} 👋
                    </h1>
                    <p className={styles.pageSub}>
                        {user?.district || 'District'} District · {user?.state || 'State'} · Last updated 3 min ago
                    </p>
                </div>
                <button className={styles.reportBtn} onClick={() => setPage('report')}>
                    📸 Provide Feedback
                </button>
            </div>

            {/* AI Alert Banner */}
            <div className={styles.alertBanner}>
                <span className={styles.alertBannerIcon}>🤖</span>
                <div className={styles.alertBannerBody}>
                    <div className={styles.alertBannerTitle}>
                        AI Alert — 2 anomalies detected near {user?.district || 'Pune'}
                    </div>
                    <div className={styles.alertBannerDesc}>
                        Nashik Road: 340% cost overrun · Kothrud Drain: stalled 45 days with no activity
                    </div>
                </div>
                <button className={styles.alertBannerBtn}>View Details →</button>
            </div>

            {/* KPI Grid */}
            <div className={styles.kpiGrid}>
                {QUICK_STATS.map((s) => (
                    <div key={s.label} className={styles.kpiCard}>
                        <div className={styles.kpiTop}>
                            <div className={styles.kpiIcon} style={{ background: s.bg, color: s.color }}>
                                {s.icon}
                            </div>
                            <div className={styles.kpiVal}>{s.value}</div>
                        </div>
                        <div className={styles.kpiLbl}>{s.label}</div>
                        <div className={styles.kpiDelta}>{s.delta}</div>
                        <div className={styles.kpiAccent} style={{ background: s.color }} />
                    </div>
                ))}
            </div>

            {/* Two-col */}
            <div className={styles.twoCol}>

                {/* Nearby Projects */}
                <div className={styles.card}>
                    <div className={styles.cardHd}>
                        <span className={styles.cardTitle}>📍 Nearby Projects</span>
                        <button className={styles.cardLink}>View Map →</button>
                    </div>
                    <div className={styles.cardBd}>
                        {filteredProjects.length === 0 && <div style={{ padding: '1rem', color: '#64748b' }}>No projects currently active in {selectedDistrict}, {selectedState}.</div>}
                        {filteredProjects.map((p) => {
                            return (
                                <div 
                                    key={p.id} 
                                    className={styles.projectRow}
                                    onClick={() => navigate(`/project/${p.id}`)}
                                    style={{ cursor: 'pointer', transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <div className={styles.projectInfo}>
                                        <div className={styles.projectName}>{p.name}</div>
                                        <div className={styles.projectMeta}>
                                            <span className={styles.schemePill}>{p.govtPhase} Phase</span>
                                            <span className={styles.projectBudget}>{p.budget}</span>
                                        </div>
                                    </div>
                                    <div className={styles.projectRight}>
                                        <div className={styles.progWrap}>
                                            <div className={styles.progTrack}>
                                                <div
                                                    className={styles.progFill}
                                                    style={{ width: `${p.progress}%`, background: p.status === 'Delayed' ? '#f59e0b' : p.status === 'Flagged' ? '#ef4444' : '#10b981' }}
                                                />
                                            </div>
                                            <span className={styles.progPct}>{p.progress}%</span>
                                        </div>
                                        <span className={styles.statusPill} style={{ 
                                            background: p.status === 'Delayed' ? '#fef3c7' : p.status === 'Flagged' ? '#fee2e2' : '#d1fae5', 
                                            color: p.status === 'Delayed' ? '#d97706' : p.status === 'Flagged' ? '#ef4444' : '#10b981' 
                                        }}>
                                            {p.status}
                                        </span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Recent Alerts */}
                <div className={styles.card}>
                    <div className={styles.cardHd}>
                        <span className={styles.cardTitle}>🔔 Recent Alerts</span>
                        <span className={styles.alertCount}>5 active</span>
                    </div>
                    <div className={styles.cardBd}>
                        {RECENT_ALERTS.map((a) => (
                            <div key={a.title} className={styles.alertItem}>
                                <div className={`${styles.alertIco} ${styles[`ico${a.type}`]}`}>
                                    {a.icon}
                                </div>
                                <div>
                                    <div className={styles.alertTitle}>{a.title}</div>
                                    <div className={styles.alertTime}>{a.time}</div>
                                </div>
                            </div>
                        ))}
                        <div className={styles.uploadZone}>
                            <div className={styles.uploadIcon}>📷</div>
                            <div className={styles.uploadText}>
                                <strong>Spot an issue?</strong> Upload a geo-tagged photo
                            </div>
                            <button className={styles.uploadBtn}>Report →</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fund Flow */}
            <div className={styles.card} style={{ marginBottom: 0 }}>
                <div className={styles.cardHd}>
                    <span className={styles.cardTitle}>💰 Fund Flow — How Your Tax Money Moves</span>
                    <span className={styles.badgeLive}>● Live</span>
                </div>
                <div className={styles.cardBd}>
                    <div className={styles.ffWrap}>
                        {[
                            { label: 'Central Govt', amt: '₹6,480Cr', bg: 'linear-gradient(135deg,#0f2044,#1a3a6b)' },
                            { label: 'State Govt', amt: '₹6,340Cr', bg: 'linear-gradient(135deg,#163660,#1e4a8a)' },
                            { label: 'Districts', amt: '₹5,890Cr', bg: 'linear-gradient(135deg,#1d5c8a,#2570a0)' },
                            { label: 'Local Bodies', amt: '₹5,480Cr', bg: 'linear-gradient(135deg,#157a4e,#1a9a62)' },
                            { label: 'Projects', amt: '₹4,630Cr', bg: 'linear-gradient(135deg,#7a4a1a,#9a6020)' },
                        ].map((node, i, arr) => (
                            <div key={node.label} className={styles.ffFlow}>
                                <div className={styles.ffBox} style={{ background: node.bg }}>
                                    <div className={styles.ffLabel}>{node.label}</div>
                                    <div className={styles.ffAmt}>{node.amt}</div>
                                </div>
                                {i < arr.length - 1 && <div className={styles.ffArrow}>→</div>}
                            </div>
                        ))}
                    </div>
                    <p className={styles.ffNote}>
                        ⚠ ₹850Cr gap between disbursed and ground-level spend — under AI audit
                    </p>
                </div>
            </div>

        </div>
    )
}

/* ═══ NEW COMPONENTS ═══ */
function FeedbackForm({ user }) {
    const { projects, addFeedback } = useData()
    const [selectedProject, setSelectedProject] = useState('')
    const [text, setText] = useState('')
    const [images, setImages] = useState([])
    const [submitted, setSubmitted] = useState(false)

    const filtered = projects.filter(p => !user?.state || (p.state === user.state && p.district === user.district))

    const handleSubmit = (e) => {
        e.preventDefault()
        if(!selectedProject || !text) return alert('Select project and write feedback')
        const matched = projects.find(p => p.id === selectedProject || p.name === selectedProject)
        addFeedback({
            projectId: matched ? matched.id : `Custom_${Date.now()}`,
            projectName: matched ? matched.name : selectedProject,
            citizenId: user?.id || 'citizen',
            text, images, state: user?.state || '', district: user?.district || ''
        })
        setSubmitted(true)
    }

    if (submitted) return (
        <div style={{ padding: '3rem', textAlign: 'center', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
            <h2>Feedback Submitted Successfully!</h2>
            <p style={{ color: '#64748b' }}>Your geo-tagged feedback has been securely recorded.</p>
            <button onClick={() => setSubmitted(false)} style={{ padding: '0.8rem 1.5rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '1rem', fontWeight: 600 }}>Submit Another</button>
        </div>
    )

    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: '#0f172a' }}>📸 Provide Transparency Feedback</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Help authorities track ground-level progress by submitting issues or updates on local projects. Geo-tags are automatically attached.</p>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#1e293b' }}>Select Project (in {user?.district || 'your district'})</label>
                    <input list="dash-projects" value={selectedProject} onChange={e => setSelectedProject(e.target.value)} placeholder="Type or select project..." style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} required />
                    <datalist id="dash-projects">
                        {filtered.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </datalist>
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#1e293b' }}>Issue Description</label>
                    <textarea value={text} onChange={e => setText(e.target.value)} rows={4} placeholder="Describe the current status or issue..." style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} required />
                </div>
                <div style={{ marginBottom: '2rem' }}>
                     <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: '#1e293b' }}>Geo-tagged Evidence (Max 3)</label>
                     <ImageUpload onPhotosUploaded={setImages} maxPhotos={3} />
                </div>
                <button type="submit" style={{ padding: '1rem 2rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Submit Secured Feedback</button>
            </form>
        </div>
    )
}

function MyReports({ user }) {
    const { feedbacks } = useData()
    const myFeedbacks = feedbacks.filter(f => f.citizenId === user?.id)

    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px' }}>
            <h2 style={{ color: '#0f172a' }}>📁 My Submitted Reports</h2>
            {myFeedbacks.length === 0 ? <p style={{ color: '#64748b' }}>No reports submitted yet.</p> : (
                <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
                {myFeedbacks.map(f => (
                    <div key={f.id} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                        <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '1.1rem' }}>{f.projectName || f.projectId}</div>
                        <p style={{ margin: '0.75rem 0', color: '#475569', lineHeight: 1.5 }}>"{f.text}"</p>
                        <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.85rem' }}>
                            <span>📅 {new Date(f.timestamp).toLocaleDateString()}</span>
                            <span>📍 {f.district}, {f.state}</span>
                        </div>
                    </div>
                ))}
                </div>
            )}
        </div>
    )
}

function ProjectsView({ user }) {
    const { projects } = useData()
    const filtered = projects.filter(p => !user?.state || (p.state === user.state && p.district === user.district))

    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px' }}>
            <h2 style={{ color: '#0f172a' }}>📍 Nearby Projects ({user?.district || 'All Districts'})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
                {filtered.map(p => (
                    <div key={p.id} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', color: '#0f172a' }}>{p.name}</h3>
                        <div style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '1rem' }}>
                            <span style={{ display: 'inline-block', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px', marginRight: '0.5rem' }}>{p.budget}</span>
                            <span style={{ display: 'inline-block', background: p.status === 'Delayed' ? '#fef3c7' : p.status === 'Flagged' ? '#fee2e2' : '#dcfce7', color: p.status === 'Delayed' ? '#d97706' : p.status === 'Flagged' ? '#ef4444' : '#166534', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{p.status}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>
                            <span>Progress</span>
                            <span>{p.progress}%</span>
                        </div>
                        <div style={{ background: '#e2e8f0', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${p.progress}%`, background: '#3b82f6', height: '100%', borderRadius: '4px' }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function SchemesView() {
    const schemes = [
        { name: 'Pradhan Mantri Gram Sadak Yojana (PMGSY)', desc: 'Rural road connectivity to unconnected habitations.' },
        { name: 'Jal Jeevan Mission', desc: 'Providing safe and adequate drinking water through tap connections.' },
        { name: 'Smart Cities Mission', desc: 'Urban renewal and retrofitting program by Govt of India.' }
    ]
    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px' }}>
            <h2 style={{ color: '#0f172a' }}>📋 Browse Government Schemes</h2>
            <div style={{ display: 'grid', gap: '1.5rem', marginTop: '1.5rem' }}>
                {schemes.map(s => (
                    <div key={s.name} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1e293b' }}>{s.name}</h3>
                        <p style={{ color: '#475569', margin: '0 0 1rem 0' }}>{s.desc}</p>
                        <button style={{ padding: '0.6rem 1.2rem', background: '#eff6ff', color: '#1d4ed8', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>Apply / View Details</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

function RTIForm() {
    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', maxWidth: '700px' }}>
            <h2 style={{ color: '#0f172a' }}>📝 File RTI Application</h2>
            <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Submit a formal Right to Information request to the respective department online.</p>
            <input placeholder="Government Department (e.g. PWD)" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '1rem' }} />
            <textarea placeholder="Enter your detailed information request..." rows={6} style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
            <button style={{ padding: '1rem 2rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', marginTop: '1.5rem', cursor: 'pointer', fontWeight: 600, width: '100%' }}>Pay ₹10 & Submit Secure RTI</button>
        </div>
    )
}

function ComplaintForm() {
    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', maxWidth: '700px' }}>
            <h2 style={{ color: '#0f172a' }}>⚠️ File Official Complaint</h2>
            <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Lodge a vigilance or corruption complaint. Your identity will be kept strictly encrypted.</p>
            <input placeholder="Subject of Complaint" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '1rem' }} />
            <textarea placeholder="Detailed description of the violation or issue..." rows={6} style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
            <div style={{ marginTop: '1.5rem' }}>
                <ImageUpload maxPhotos={2} />
            </div>
            <button style={{ padding: '1rem 2rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', marginTop: '1.5rem', cursor: 'pointer', fontWeight: 600, width: '100%' }}>Submit to Vigilance Officer</button>
        </div>
    )
}

function AlertSettings() {
    return (
        <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', maxWidth: '600px' }}>
            <h2 style={{ color: '#0f172a' }}>📲 Alert Preferences</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Manage how PragatiDrishti contacts you.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontWeight: 500, color: '#334155' }}>
                    <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px' }} /> SMS Alerts for Nearby Projects Updates
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontWeight: 500, color: '#334155' }}>
                    <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px' }} /> Email Notifications for RTI / Complaint Updates
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', fontWeight: 500, color: '#334155' }}>
                    <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px' }} /> Notify when my Feedback is verified by AI or Admin
                </label>
            </div>
            <button style={{ padding: '1rem 2rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', marginTop: '2.5rem', cursor: 'pointer', fontWeight: 600 }}>Save Preferences</button>
        </div>
    )
}