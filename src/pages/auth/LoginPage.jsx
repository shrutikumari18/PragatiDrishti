import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { ROLES, ROLE_META } from '../../constants/roles'
import { ROUTES } from '../../constants/routes'
import styles from './AuthPage.module.css'

const ROLE_LIST = [ROLES.CITIZEN, ROLES.GOVERNMENT, ROLES.CONTRACTOR]

export default function LoginPage() {
    const navigate = useNavigate()
    const { login, authError, clearError, isLoading } = useAuth()

    const [step, setStep] = useState(1)
    const [selectedRole, setRole] = useState(null)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPw, setShowPw] = useState(false)
    const [errors, setErrors] = useState({})
    const [location, setLocation] = useState(null)

    const getLocation = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                (err) => console.warn('Location error:', err)
            )
        }
    }

    const handleRoleSelect = (role) => {
        setRole(role)
        clearError()
        setErrors({})
        const demos = {
            [ROLES.CITIZEN]: 'citizen@demo.com',
            [ROLES.GOVERNMENT]: 'authority@demo.com',
            [ROLES.CONTRACTOR]: 'contractor@demo.com',
        }
        setEmail(demos[role])
        setPassword('demo123')
        setStep(2)
    }

    const handleBack = () => {
        setStep(1)
        setRole(null)
        clearError()
        setErrors({})
    }

    const validate = () => {
        const e = {}
        if (!email.trim()) e.email = 'Email is required'
        if (!password.trim()) e.password = 'Password is required'
        if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email'
        if (!location) e.location = 'Location access is highly recommended for proper functioning.'
        return e
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        setErrors({})
        const result = await login(email, password, selectedRole)
        if (result.success) navigate(result.redirectTo, { replace: true })
    }

    const meta = selectedRole ? ROLE_META[selectedRole] : null

    return (
        <div className={styles.page}>
            <div className={styles.bg} />
            <div className={styles.bgGrid} />

            {/* Top bar */}
            <div className={styles.topBar}>
                <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
                    <div className={styles.emblem}>P</div>
                    <span className={styles.logoName}>
                        Pragati<em>Drishti</em>
                    </span>
                </div>
                <span className={styles.topBarRight}>
                    Don't have an account?{' '}
                    <Link to={ROUTES.SIGNUP} className={styles.topLink}>
                        Sign up free →
                    </Link>
                </span>
            </div>

            {/* Card */}
            <div className={styles.cardWrap}>
                <div className={styles.card}>

                    {/* STEP 1 — Role Selection */}
                    {step === 1 && (
                        <>
                            <div className={styles.cardHeader}>
                                <h1 className={styles.cardTitle}>Welcome back</h1>
                                <p className={styles.cardSub}>
                                    Select your role to continue
                                </p>
                            </div>

                            <div className={styles.roleGrid}>
                                {ROLE_LIST.map((role) => {
                                    const m = ROLE_META[role]
                                    return (
                                        <button
                                            key={role}
                                            className={styles.roleCard}
                                            onClick={() => handleRoleSelect(role)}
                                            style={{ '--role-color': m.color, '--role-bg': m.bgColor }}
                                        >
                                            <div className={styles.roleIcon}>{m.icon}</div>
                                            <div>
                                                <div className={styles.roleLabel}>{m.label}</div>
                                                <div className={styles.roleDesc}>{m.desc}</div>
                                            </div>
                                            <div className={styles.roleArrow}>→</div>
                                        </button>
                                    )
                                })}
                            </div>

                            <p className={styles.demoNote}>
                                Demo — <code>citizen@demo.com</code> · <code>authority@demo.com</code> · <code>contractor@demo.com</code>
                                {' '}| Password: <code>demo123</code>
                            </p>
                        </>
                    )}

                    {/* STEP 2 — Credentials */}
                    {step === 2 && meta && (
                        <>
                            <button className={styles.backBtn} onClick={handleBack}>
                                ← Back to roles
                            </button>

                            <div className={styles.cardHeader}>
                                <div className={styles.roleBadge}>
                                    {meta.icon} Signing in as {meta.label}
                                </div>
                                <h1 className={styles.cardTitle}>Sign in</h1>
                                <p className={styles.cardSub}>
                                    Enter your credentials to access your dashboard
                                </p>
                            </div>

                            {authError && (
                                <div className={styles.errorBanner}>⚠ {authError}</div>
                            )}

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="form-group">
                                    <label className="form-label">Email address</label>
                                    <input
                                        type="email"
                                        className={`form-input ${errors.email ? 'error' : ''}`}
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
                                        autoComplete="email"
                                        autoFocus
                                    />
                                    {errors.email && <div className="form-error">⚠ {errors.email}</div>}
                                </div>

                                <div className="form-group">
                                    <div className={styles.pwLabelRow}>
                                        <label className="form-label">Password</label>
                                        <Link to={ROUTES.FORGOT_PASSWORD} className={styles.forgotLink}>
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className={styles.pwWrap}>
                                        <input
                                            type={showPw ? 'text' : 'password'}
                                            className={`form-input ${errors.password ? 'error' : ''}`}
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })) }}
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            className={styles.eyeBtn}
                                            onClick={() => setShowPw(v => !v)}
                                            aria-label="Toggle password"
                                        >
                                            {showPw ? '🙈' : '👁️'}
                                        </button>
                                    </div>
                                    {errors.password && <div className="form-error">⚠ {errors.password}</div>}
                                </div>

                                {/* Location Box */}
                                <div className="form-group" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1e293b' }}>📍 Location Access</div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Required to verify nearby projects and reports.</div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={getLocation}
                                            style={{
                                                background: location ? '#10b981' : '#3b82f6', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer', fontSize: '0.8rem'
                                            }}
                                        >
                                            {location ? '✓ Location Saved' : 'Turn On Location'}
                                        </button>
                                    </div>
                                    {errors.location && <div className="form-error" style={{ marginTop: '0.5rem' }}>⚠ {errors.location}</div>}
                                </div>

                                <button
                                    type="submit"
                                    className={styles.submitBtn}
                                    disabled={isLoading}
                                >
                                    {isLoading
                                        ? <><span className="spinner" /> Signing in...</>
                                        : `Sign in as ${meta.label} →`
                                    }
                                </button>
                            </form>

                            <p className={styles.switchRole}>
                                Wrong role?{' '}
                                <button className={styles.switchBtn} onClick={handleBack}>
                                    Choose a different role
                                </button>
                            </p>
                        </>
                    )}

                </div>

                <p className={styles.signupCta}>
                    New to PragatiDrishti?{' '}
                    <Link to={ROUTES.SIGNUP} className={styles.signupLink}>
                        Create a free account
                    </Link>
                </p>
            </div>
        </div>
    )
}