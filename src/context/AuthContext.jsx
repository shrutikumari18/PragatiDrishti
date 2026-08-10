import { createContext, useState, useEffect, useCallback } from 'react'
import { ROLES, ROLE_DASHBOARDS } from '../constants/roles'

// Create the context
export const AuthContext = createContext(null)

// Mock users for development (replace with real API later)
const MOCK_USERS = [
    {
        id: 1,
        name: 'Ramesh Kumar',
        email: 'citizen@demo.com',
        password: 'demo123',
        role: ROLES.CITIZEN,
        district: 'Pune',
        phone: '9876543210',
    },
    {
        id: 2,
        name: 'Priya Sharma',
        email: 'authority@demo.com',
        password: 'demo123',
        role: ROLES.GOVERNMENT,
        department: 'Public Works Department',
        designation: 'Executive Engineer',
        district: 'Nashik',
    },
    {
        id: 3,
        name: 'Admin User',
        email: 'admin@demo.com',
        password: 'demo123',
        role: ROLES.ADMIN,
    },
]

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)   // user object
    const [role, setRole] = useState(null)   // CITIZEN | GOVERNMENT | ADMIN
    const [isLoading, setIsLoading] = useState(true) // initial auth check
    const [authError, setAuthError] = useState('')   // login error message

    // ── On mount: restore session from localStorage ──
    useEffect(() => {
        try {
            const savedUser = localStorage.getItem('nd_user')
            const savedRole = localStorage.getItem('nd_role')
            if (savedUser && savedRole) {
                setUser(JSON.parse(savedUser))
                setRole(savedRole)
            }
        } catch {
            localStorage.removeItem('nd_user')
            localStorage.removeItem('nd_role')
        } finally {
            setIsLoading(false)
        }
    }, [])

    // ── LOGIN ──
    const login = useCallback(async (email, password, selectedRole) => {
        setAuthError('')
        setIsLoading(true)

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800))

        // Find matching mock user
        const found = MOCK_USERS.find(
            u =>
                u.email.toLowerCase() === email.toLowerCase() &&
                u.password === password &&
                u.role === selectedRole
        )

        if (!found) {
            setIsLoading(false)
            const msg = 'Invalid credentials or wrong role selected.'
            setAuthError(msg)
            return { success: false, error: msg }
        }

        // Strip password before storing
        const { password: _pw, ...safeUser } = found

        // Persist to localStorage
        localStorage.setItem('nd_user', JSON.stringify(safeUser))
        localStorage.setItem('nd_role', safeUser.role)

        setUser(safeUser)
        setRole(safeUser.role)
        setIsLoading(false)

        return {
            success: true,
            redirectTo: ROLE_DASHBOARDS[safeUser.role],
        }
    }, [])

    // ── SIGNUP ──
    const signup = useCallback(async (formData, selectedRole) => {
        setAuthError('')
        setIsLoading(true)

        await new Promise(resolve => setTimeout(resolve, 1000))

        // In real app: POST /api/auth/signup
        // For now: mock success
        const newUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            role: selectedRole,
            state: formData.state || '',
            district: formData.district || '',
        }

        localStorage.setItem('nd_user', JSON.stringify(newUser))
        localStorage.setItem('nd_role', selectedRole)

        setUser(newUser)
        setRole(selectedRole)
        setIsLoading(false)

        return {
            success: true,
            redirectTo: ROLE_DASHBOARDS[selectedRole],
        }
    }, [])

    // ── LOGOUT ──
    const logout = useCallback(() => {
        localStorage.removeItem('nd_user')
        localStorage.removeItem('nd_role')
        setUser(null)
        setRole(null)
    }, [])

    // ── CLEAR ERROR ──
    const clearError = useCallback(() => setAuthError(''), [])

    const value = {
        user,
        role,
        isLoggedIn: !!user,
        isLoading,
        authError,
        login,
        signup,
        logout,
        clearError,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}