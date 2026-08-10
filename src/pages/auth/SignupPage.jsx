import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { ROLES, ROLE_META } from '../../constants/roles'
import { ROUTES } from '../../constants/routes'
import { INDIAN_STATES } from '../../constants/states'
import { STATE_DISTRICTS } from '../../constants/districts'
import styles from './AuthPage.module.css'

const ROLE_LIST = [ROLES.CITIZEN, ROLES.GOVERNMENT, ROLES.CONTRACTOR]

const DEPARTMENTS = [
    'Public Works Department (PWD)',
    'Municipal Corporation',
    'State Finance Department',
    'Jal Jeevan Mission Office',
    'Smart Cities SPV',
    'Panchayat Samiti',
    'Rural Development Department',
    'Urban Development Department',
]

export default function SignupPage() {
    const navigate = useNavigate()
    const { signup, authError, clearError, isLoading } = useAuth()

    const [selectedRole, setRole] = useState(ROLES.CITIZEN)
    const [form, setForm] = useState({
        name: '', email: '', password: '',
        confirm: '', phone: '',
        // Citizen specific
        state: '', district: '', block: '', gender: '',
        // Government/Contractor specific
        department: '', designation: '', address: ''
    })
    const [location, setLocation] = useState(null)
    const [showPw, setShowPw] = useState(false)
    const [errors, setErrors] = useState({})

    const update = (field) => (e) => {
        setForm(prev => ({ ...prev, [field]: e.target.value }))
        setErrors(prev => ({ ...prev, [field]: '' }))
        clearError()
    }

    const getLocation = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                (err) => console.warn('Location error:', err)
            )
        }
    }

    const validate = () => {
        const e = {}
        if (!form.name.trim()) e.name = 'Full name is required'
        if (!form.email.trim()) e.email = 'Email is required'
        if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
        if (!form.password) e.password = 'Password is required'
        if (form.password.length < 6) e.password = 'Minimum 6 characters'
        if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
        if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Phone number must be exactly 10 digits'
        
        if (selectedRole === ROLES.CITIZEN) {
            if (!form.state) e.state = 'Select your state'
            if (!form.district) e.district = 'Select your district'
            if (!form.block) e.block = 'Block is required'
            if (!form.gender) e.gender = 'Gender is required'
        }
        if (selectedRole === ROLES.GOVERNMENT) {
            if (!form.department) e.department = 'Select your department'
        }
        if (selectedRole === ROLES.CONTRACTOR) {
            if (!form.designation) e.designation = 'Designation/Company name is required'
            if (!form.address) e.address = 'Address is required'
        }
        if (!location) e.location = 'Location access is highly recommended for proper functioning.'
        return e
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        const result = await signup(form, selectedRole)
        if (result.success) navigate(result.redirectTo, { replace: true })
    }

    const meta = ROLE_META[selectedRole]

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
                    Already have an account?{' '}
                    <Link to={ROUTES.LOGIN} className={styles.topLink}>
                        Log in →
                    </Link>
                </span>
            </div>

            {/* Card */}
            <div className={styles.cardWrap}>
                <div className={styles.card}>

                    <div className={styles.cardHeader}>
                        <h1 className={styles.cardTitle}>Create account</h1>
                        <p className={styles.cardSub}>
                            Select your role and fill in the details below
                        </p>
                    </div>

                    {/* Role picker */}
                    <div className={styles.rolePickerRow}>
                        {ROLE_LIST.map((role) => {
                            const m = ROLE_META[role]
                            return (
                                <button
                                    key={role}
                                    type="button"
                                    className={`${styles.rolePickerBtn} ${selectedRole === role ? styles.selected : ''}`}
                                    onClick={() => { setRole(role); clearError() }}
                                >
                                    <span className={styles.rolePickerIcon}>{m.icon}</span>
                                    <span className={styles.rolePickerLabel}>{m.label}</span>
                                </button>
                            )
                        })}
                    </div>

                    {/* Role badge */}
                    <div className={styles.roleBadge} style={{ marginBottom: '1.25rem' }}>
                        {meta.icon} Signing up as {meta.label}
                    </div>

                    {authError && (
                        <div className={styles.errorBanner}>⚠ {authError}</div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        <div className="form-group">
                            <label className="form-label">Full name</label>
                            <input
                                type="text"
                                className={`form-input ${errors.name ? 'error' : ''}`}
                                placeholder="e.g. Ramesh Kumar"
                                value={form.name}
                                onChange={update('name')}
                                autoFocus
                            />
                            {errors.name && <div className="form-error">⚠ {errors.name}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email address</label>
                            <input
                                type="email"
                                className={`form-input ${errors.email ? 'error' : ''}`}
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={update('email')}
                            />
                            {errors.email && <div className="form-error">⚠ {errors.email}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mobile number</label>
                            <input
                                type="tel"
                                className="form-input"
                                placeholder="10-digit mobile number"
                                value={form.phone}
                                onChange={update('phone')}
                            />
                        </div>

                        {/* Citizen: State, District, Block, Gender */}
                        {selectedRole === ROLES.CITIZEN && (
                            <>
                                <div className="form-group">
                                    <label className="form-label">State</label>
                                    <select
                                        className={`form-select ${errors.state ? 'error' : ''}`}
                                        value={form.state}
                                        onChange={e => { update('state')(e); update('district')({ target: { value: '' } }) }}
                                    >
                                        <option value="">-- Select State --</option>
                                        {INDIAN_STATES.map(s => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                    {errors.state && <div className="form-error">⚠ {errors.state}</div>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">District</label>
                                    <select
                                        className={`form-select ${errors.district ? 'error' : ''}`}
                                        value={form.district}
                                        onChange={update('district')}
                                        disabled={!form.state}
                                    >
                                        <option value="">-- Select district --</option>
                                        {(STATE_DISTRICTS[form.state] || []).map(d => (
                                            <option key={d} value={d}>{d}</option>
                                        ))}
                                    </select>
                                    {errors.district && <div className="form-error">⚠ {errors.district}</div>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Block / Taluka</label>
                                    <input
                                        type="text" className={`form-input ${errors.block ? 'error' : ''}`}
                                        placeholder="e.g. Haveli" value={form.block} onChange={update('block')}
                                    />
                                    {errors.block && <div className="form-error">⚠ {errors.block}</div>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Gender</label>
                                    <select className={`form-select ${errors.gender ? 'error' : ''}`} value={form.gender} onChange={update('gender')}>
                                        <option value="">-- Select gender --</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.gender && <div className="form-error">⚠ {errors.gender}</div>}
                                </div>
                            </>
                        )}

                        {/* Government/Contractor Specifics */}
                        {(selectedRole === ROLES.GOVERNMENT || selectedRole === ROLES.CONTRACTOR) && (
                            <>
                                {selectedRole === ROLES.GOVERNMENT && (
                                    <div className="form-group">
                                        <label className="form-label">Department</label>
                                        <select
                                            className={`form-select ${errors.department ? 'error' : ''}`}
                                            value={form.department}
                                            onChange={update('department')}
                                        >
                                            <option value="">-- Select department --</option>
                                            {DEPARTMENTS.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                        {errors.department && <div className="form-error">⚠ {errors.department}</div>}
                                    </div>
                                )}
                                <div className="form-group">
                                    <label className="form-label">{selectedRole === ROLES.CONTRACTOR ? 'Designation / Company Name' : 'Designation'}</label>
                                    <input
                                        type="text" className={`form-input ${errors.designation ? 'error' : ''}`}
                                        placeholder={selectedRole === ROLES.CONTRACTOR ? "e.g. ABC Constructions" : "e.g. Executive Engineer"}
                                        value={form.designation} onChange={update('designation')}
                                    />
                                    {errors.designation && <div className="form-error">⚠ {errors.designation}</div>}
                                </div>
                                {selectedRole === ROLES.CONTRACTOR && (
                                    <div className="form-group">
                                        <label className="form-label">Company Address</label>
                                        <textarea
                                            className={`form-input ${errors.address ? 'error' : ''}`}
                                            placeholder="Full company address"
                                            value={form.address} onChange={update('address')} rows={3}
                                        />
                                        {errors.address && <div className="form-error">⚠ {errors.address}</div>}
                                    </div>
                                )}
                            </>
                        )}

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className={styles.pwWrap}>
                                <input
                                    type={showPw ? 'text' : 'password'}
                                    className={`form-input ${errors.password ? 'error' : ''}`}
                                    placeholder="Minimum 6 characters"
                                    value={form.password}
                                    onChange={update('password')}
                                />
                                <button
                                    type="button"
                                    className={styles.eyeBtn}
                                    onClick={() => setShowPw(v => !v)}
                                >
                                    {showPw ? '🙈' : '👁️'}
                                </button>
                            </div>
                            {errors.password && <div className="form-error">⚠ {errors.password}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Confirm password</label>
                            <input
                                type="password"
                                className={`form-input ${errors.confirm ? 'error' : ''}`}
                                placeholder="Re-enter your password"
                                value={form.confirm}
                                onChange={update('confirm')}
                            />
                            {errors.confirm && <div className="form-error">⚠ {errors.confirm}</div>}
                        </div>

                        {/* Location Box */}
                        <div className="form-group" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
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
                                ? <><span className="spinner" /> Creating account...</>
                                : `Create ${meta.label} Account →`
                            }
                        </button>

                    </form>
                </div>

                <p className={styles.signupCta}>
                    Already have an account?{' '}
                    <Link to={ROUTES.LOGIN} className={styles.signupLink}>
                        Log in instead
                    </Link>
                </p>
            </div>
        </div>
    )
}