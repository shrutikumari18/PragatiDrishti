export const ROLES = {
    CITIZEN: 'CITIZEN',
    GOVERNMENT: 'GOVERNMENT',
    CONTRACTOR: 'CONTRACTOR',
}

export const ROLE_DASHBOARDS = {
    [ROLES.CITIZEN]: '/citizen/dashboard',
    [ROLES.GOVERNMENT]: '/government/dashboard',
    [ROLES.CONTRACTOR]: '/contractor/dashboard',
}

// Role display info (for UI)
export const ROLE_META = {
    [ROLES.CITIZEN]: {
        label: 'Citizen',
        icon: '👤',
        desc: 'Track projects, report issues, file RTI',
        color: '#1e4a80',
        bgColor: '#e6edf8',
    },
    [ROLES.GOVERNMENT]: {
        label: 'Government Officer',
        icon: '🏛️',
        desc: 'Monitor projects, manage funds, respond to RTI',
        color: '#157a4e',
        bgColor: '#e4f5ec',
    },
    [ROLES.CONTRACTOR]: {
        label: 'Contractor',
        icon: '🏗️',
        desc: 'Manage projects, submit updates, monitor material logs',
        color: '#c8a84b',
        bgColor: '#f5edd6',
    },
}