import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

/**
 * useAuth — access auth state and actions anywhere
 *
 * Usage:
 *   const { user, role, isLoggedIn, login, logout } = useAuth()
 */
export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used inside <AuthProvider>')
    }

    return context
}