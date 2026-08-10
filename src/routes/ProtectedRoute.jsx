import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { ROLE_DASHBOARDS } from '../constants/roles'

/**
 * ProtectedRoute — wraps dashboard pages
 * 1. Not logged in → /login
 * 2. Logged in but wrong role → their own dashboard
 * 3. Correct role → render page
 */
export default function ProtectedRoute({ allowedRoles = [] }) {
    const { isLoggedIn, role, isLoading } = useAuth()

    if (isLoading) return null

    // Not logged in at all
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    // Logged in but trying to access wrong role's page
    if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
        return <Navigate to={ROLE_DASHBOARDS[role]} replace />
    }

    return <Outlet />
}