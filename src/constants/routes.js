// All route paths — single source of truth
export const ROUTES = {
    // Public
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    FORGOT_PASSWORD: '/forgot-password',

    // Citizen
    CITIZEN_DASHBOARD: '/citizen/dashboard',
    CITIZEN_PROJECTS: '/citizen/projects',
    CITIZEN_REPORT: '/citizen/report',
    CITIZEN_MY_REPORTS: '/citizen/my-reports',
    CITIZEN_FUND_FLOW: '/citizen/fund-flow',
    CITIZEN_SCHEMES: '/citizen/schemes',
    CITIZEN_BUDGET_VOTE: '/citizen/budget-voting',
    CITIZEN_RTI: '/citizen/rti',

    // Government
    GOV_DASHBOARD: '/government/dashboard',
    GOV_PROJECTS: '/government/projects',
    GOV_FUNDS: '/government/funds',
    GOV_CONTRACTORS: '/government/contractors',
    GOV_REPORTS: '/government/reports',
    GOV_SCHEMES: '/government/schemes',
    GOV_RTI: '/government/rti',

    // Admin
    ADMIN_DASHBOARD: '/admin/dashboard',
    ADMIN_USERS: '/admin/users',
    ADMIN_ALERTS: '/admin/alerts',
    ADMIN_PROJECTS: '/admin/projects',
    ADMIN_ANALYTICS: '/admin/analytics',
    ADMIN_CONTRACTORS: '/admin/contractors',
    ADMIN_REPORTS: '/admin/reports',
}