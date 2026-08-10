import { useState } from 'react'
import styles from './PragatiMeter.module.css'

const DISTRICTS = ['Pune', 'Nashik', 'Nagpur', 'Amravati', 'Aurangabad', 'Solapur']

const DISTRICT_DATA = {
    Pune: {
        score: 72, label: 'Good', rank: '4th of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 81, color: '#16a34a', bar: '#22c55e', note: '+6 pts from last quarter' },
            { name: 'Project delivery', score: 64, color: '#c97010', bar: '#f59e0b', note: '18 projects overdue' },
            { name: 'Citizen satisfaction', score: 77, color: '#1e4a80', bar: '#4f7ef8', note: 'Based on 3,240 ratings' },
            { name: 'Transparency index', score: 88, color: '#15803d', bar: '#22c55e', note: 'Docs published on time' },
            { name: 'Corruption risk', score: 38, color: '#dc2626', bar: '#ef4444', note: '3 active AI flags' },
            { name: 'Report resolution', score: 69, color: '#c97010', bar: '#f59e0b', note: 'Avg 5.2 days to resolve' },
        ],
    },
    Nashik: {
        score: 58, label: 'Average', rank: '12th of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 65, color: '#c97010', bar: '#f59e0b', note: 'Below state average' },
            { name: 'Project delivery', score: 52, color: '#dc2626', bar: '#ef4444', note: '28 projects overdue' },
            { name: 'Citizen satisfaction', score: 61, color: '#c97010', bar: '#f59e0b', note: 'Based on 1,840 ratings' },
            { name: 'Transparency index', score: 72, color: '#16a34a', bar: '#22c55e', note: 'Most docs published' },
            { name: 'Corruption risk', score: 61, color: '#dc2626', bar: '#ef4444', note: '7 active AI flags' },
            { name: 'Report resolution', score: 48, color: '#dc2626', bar: '#ef4444', note: 'Avg 9.1 days to resolve' },
        ],
    },
    Nagpur: {
        score: 83, label: 'Excellent', rank: '2nd of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 90, color: '#16a34a', bar: '#22c55e', note: '+12 pts from last quarter' },
            { name: 'Project delivery', score: 78, color: '#16a34a', bar: '#22c55e', note: 'Only 5 projects overdue' },
            { name: 'Citizen satisfaction', score: 85, color: '#16a34a', bar: '#22c55e', note: 'Based on 4,120 ratings' },
            { name: 'Transparency index', score: 92, color: '#16a34a', bar: '#22c55e', note: 'All docs published on time' },
            { name: 'Corruption risk', score: 18, color: '#16a34a', bar: '#22c55e', note: 'Only 1 active AI flag' },
            { name: 'Report resolution', score: 80, color: '#16a34a', bar: '#22c55e', note: 'Avg 2.8 days to resolve' },
        ],
    },
    Amravati: {
        score: 47, label: 'Poor', rank: '28th of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 44, color: '#dc2626', bar: '#ef4444', note: 'Significantly behind' },
            { name: 'Project delivery', score: 41, color: '#dc2626', bar: '#ef4444', note: '42 projects overdue' },
            { name: 'Citizen satisfaction', score: 52, color: '#c97010', bar: '#f59e0b', note: 'Based on 980 ratings' },
            { name: 'Transparency index', score: 58, color: '#c97010', bar: '#f59e0b', note: 'Several docs delayed' },
            { name: 'Corruption risk', score: 74, color: '#dc2626', bar: '#ef4444', note: '11 active AI flags' },
            { name: 'Report resolution', score: 39, color: '#dc2626', bar: '#ef4444', note: 'Avg 14 days to resolve' },
        ],
    },
    Aurangabad: {
        score: 65, label: 'Average', rank: '9th of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 70, color: '#c97010', bar: '#f59e0b', note: 'Near state average' },
            { name: 'Project delivery', score: 62, color: '#c97010', bar: '#f59e0b', note: '21 projects overdue' },
            { name: 'Citizen satisfaction', score: 68, color: '#c97010', bar: '#f59e0b', note: 'Based on 2,140 ratings' },
            { name: 'Transparency index', score: 74, color: '#16a34a', bar: '#22c55e', note: 'Docs mostly on time' },
            { name: 'Corruption risk', score: 45, color: '#c97010', bar: '#f59e0b', note: '4 active AI flags' },
            { name: 'Report resolution', score: 60, color: '#c97010', bar: '#f59e0b', note: 'Avg 7.2 days to resolve' },
        ],
    },
    Solapur: {
        score: 79, label: 'Good', rank: '5th of 36', state: 'Maharashtra',
        metrics: [
            { name: 'Fund utilisation', score: 84, color: '#16a34a', bar: '#22c55e', note: '+8 pts from last quarter' },
            { name: 'Project delivery', score: 72, color: '#16a34a', bar: '#22c55e', note: '9 projects overdue' },
            { name: 'Citizen satisfaction', score: 80, color: '#16a34a', bar: '#22c55e', note: 'Based on 2,890 ratings' },
            { name: 'Transparency index', score: 85, color: '#16a34a', bar: '#22c55e', note: 'All docs published' },
            { name: 'Corruption risk', score: 28, color: '#16a34a', bar: '#22c55e', note: '2 active AI flags' },
            { name: 'Report resolution', score: 74, color: '#16a34a', bar: '#22c55e', note: 'Avg 3.6 days to resolve' },
        ],
    },
}

const SCORE_LABEL = {
    Excellent: { color: '#15803d', bg: '#dcfce7' },
    Good: { color: '#1e4a80', bg: '#dbeafe' },
    Average: { color: '#c97010', bg: '#fef3c7' },
    Poor: { color: '#dc2626', bg: '#fee2e2' },
}

export default function PragatiMeter() {
    const [selected, setSelected] = useState('Pune')
    const data = DISTRICT_DATA[selected]
    const labelStyle = SCORE_LABEL[data.label]

    // Donut circle math
    const radius = 54
    const circ = 2 * Math.PI * radius
    const dash = (data.score / 100) * circ

    return (
        <div className={styles.page}>

            {/* Header */}
            <div className={styles.hd}>
                <div>
                    <h2 className={styles.title}>Pragatimeter — District Health Score</h2>
                    <p className={styles.sub}>
                        Composite score across fund utilisation, project delivery, citizen satisfaction &amp; transparency
                    </p>
                </div>
                <span className={styles.updatedBadge}>Updated today</span>
            </div>

            {/* Main grid */}
            <div className={styles.mainGrid}>

                {/* Left — Donut */}
                <div className={styles.donutCol}>
                    <div className={styles.donutWrap}>
                        <svg width="160" height="160" viewBox="0 0 160 160">
                            <circle
                                cx="80" cy="80" r={radius}
                                fill="none" stroke="#e4eaf5" strokeWidth="14"
                            />
                            <circle
                                cx="80" cy="80" r={radius}
                                fill="none"
                                stroke="#4f7ef8"
                                strokeWidth="14"
                                strokeLinecap="round"
                                strokeDasharray={`${dash} ${circ - dash}`}
                                strokeDashoffset={circ / 4}
                                style={{ transition: 'stroke-dasharray 0.8s ease' }}
                            />
                        </svg>
                        <div className={styles.donutCenter}>
                            <div className={styles.donutScore}>{data.score}</div>
                            <div className={styles.donutOutOf}>out of 100</div>
                            <div
                                className={styles.donutLabel}
                                style={{ color: labelStyle.color }}
                            >
                                {data.label}
                            </div>
                        </div>
                    </div>

                    <div className={styles.districtInfo}>
                        <div className={styles.districtName}>{selected}, {data.state}</div>
                        <div className={styles.districtRank}>Rank <strong>{data.rank}</strong></div>
                    </div>

                    <button className={styles.compareBtn}>Compare districts ↗</button>
                </div>

                {/* Right — Metrics grid */}
                <div className={styles.metricsGrid}>
                    {data.metrics.map((m) => (
                        <div key={m.name} className={styles.metricCard}>
                            <div className={styles.metricTop}>
                                <span className={styles.metricName}>{m.name}</span>
                                <span className={styles.metricScore} style={{ color: m.color }}>
                                    {m.score}
                                </span>
                            </div>
                            <div className={styles.metricTrack}>
                                <div
                                    className={styles.metricFill}
                                    style={{ width: `${m.score}%`, background: m.bar }}
                                />
                            </div>
                            <div className={styles.metricNote}>{m.note}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* District tabs */}
            <div className={styles.tabs}>
                {DISTRICTS.map((d) => (
                    <button
                        key={d}
                        className={`${styles.tab} ${selected === d ? styles.tabActive : ''}`}
                        onClick={() => setSelected(d)}
                    >
                        {d}
                    </button>
                ))}
            </div>

        </div>
    )
}