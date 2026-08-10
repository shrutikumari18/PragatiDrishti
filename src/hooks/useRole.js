import { useAuth } from './useAuth'
import { ROLES } from '../constants/roles'

/**
 * useRole — role checking helpers
 *
 * Usage:
 *   const { isCitizen, isGovt, isAdmin, hasRole } = useRole()
 */
export function useRole() {
    const { role } = useAuth()

    return {
        role,
        isCitizen: role === ROLES.CITIZEN,
        isGovernment: role === ROLES.GOVERNMENT,
        isAdmin: role === ROLES.ADMIN,

        // Check against any array of roles
        hasRole: (allowedRoles = []) => allowedRoles.includes(role),
    }
}