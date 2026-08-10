import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { ROLE_DASHBOARDS } from '../constants/roles'

/**
 * PublicRoute — wraps login/signup pages
 * If user is already logged in → redirect to their dashboard
 */
export default function PublicRoute() {
    const { isLoggedIn, role, isLoading } = useAuth()

    if (isLoading) return null // wait for session restore

    if (isLoggedIn && role) {
        return <Navigate to={ROLE_DASHBOARDS[role]} replace />
    }

    return <Outlet />
}