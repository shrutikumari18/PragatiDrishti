import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import styles from './AuthPage.module.css'

export default function ForgotPassword() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
            return setError('Please enter a valid email address.')
        }
        
        // Mock successful OTP / Reset Link dispatch
        setTimeout(() => setSubmitted(true), 600)
    }

    return (
        <div className={styles.page}>
            <div className={styles.bg} />
            <div className={styles.bgGrid} />

            {/* Top bar */}
            <div className={styles.topBar}>
                <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
                    <div className={styles.emblem}>P</div>
                    <span className={styles.logoName}>Pragati<em>Drishti</em></span>
                </div>
            </div>

            {/* Card */}
            <div className={styles.cardWrap}>
                <div className={styles.card}>
                    {submitted ? (
                        <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✉️</div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#0f172a' }}>Check your inbox</h2>
                            <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.5 }}>
                                We have sent a secure password reset link to <br/><strong>{email}</strong>.
                            </p>
                            <button 
                                className={styles.submitBtn} 
                                onClick={() => navigate(ROUTES.LOGIN)}
                            >
                                Back to Log In
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className={styles.cardHeader}>
                                <h1 className={styles.cardTitle}>Reset Password</h1>
                                <p className={styles.cardSub}>
                                    Enter your registered email address to receive a secure password reset link.
                                </p>
                            </div>

                            {error && <div className={styles.errorBanner}>⚠ {error}</div>}

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="form-group">
                                    <label className="form-label">Email address</label>
                                    <input
                                        type="email"
                                        className={`form-input ${error ? 'error' : ''}`}
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setError('') }}
                                        autoFocus
                                    />
                                </div>

                                <button type="submit" className={styles.submitBtn}>
                                    Send Reset Link →
                                </button>
                            </form>
                        </>
                    )}
                </div>

                <p className={styles.signupCta}>
                    Remember your password?{' '}
                    <Link to={ROUTES.LOGIN} className={styles.signupLink}>
                        Log in instead
                    </Link>
                </p>
            </div>
        </div>
    )
}