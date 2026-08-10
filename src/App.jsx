import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import { LanguageProvider } from './context/LanguageContext'
import PublicRoute from './routes/PublicRoute'
import ProtectedRoute from './routes/ProtectedRoute'
import AccessibilityWidget from './components/AccessibilityWidget'

// Pages
import LandingPage from './pages/landing/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import ForgotPassword from './pages/auth/ForgotPassword'

// Common & Public
import GuestFeedback from './pages/public/GuestFeedback'
import Leaderboard from './pages/common/Leaderboard'
import ProfilePage from './pages/common/ProfilePage'

// Citizen pages (placeholders — will be built next)
import CitizenDashboard from './pages/citizen/CitizenDashboard'

// Government pages (placeholders)
import AuthorityDashboard from './pages/authority/AuthorityDashboard'
import AIAuditPanel from './pages/authority/AIAuditPanel'

// Contractor pages (replacing Admin)
import ContractorDashboard from './pages/contractor/ContractorDashboard'

// Project Pages
import ProjectDetail from './pages/citizen/ProjectDetail'

import { ROLES } from './constants/roles'

function App() {
  return (
    <LanguageProvider>
      <AccessibilityWidget />
      <BrowserRouter>
        <AuthProvider>
          <DataProvider>
            <Routes>

          {/* ── PUBLIC ROUTES ── */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth routes — only for logged OUT users */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

          <Route path="/guest-feedback" element={<GuestFeedback />} />
          <Route path="/project/:id" element={<ProjectDetail />} />

          {/* ── COMMON PROTECTED ROUTES ── */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.CITIZEN, ROLES.CONTRACTOR, ROLES.GOVERNMENT]} />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={[ROLES.CITIZEN, ROLES.GOVERNMENT]} />}>
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Route>

          {/* ── CITIZEN ROUTES ── */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.CITIZEN]} />}>
            <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
            {/* More citizen routes will go here */}
          </Route>

          {/* ── GOVERNMENT ROUTES ── */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.GOVERNMENT]} />}>
            <Route path="/government/dashboard" element={<AuthorityDashboard />} />
            <Route path="/authority/ai-audit" element={<AIAuditPanel />} />
            {/* More govt routes will go here */}
          </Route>

          {/* ── CONTRACTOR ROUTES ── */}
           <Route element={<ProtectedRoute allowedRoles={[ROLES.CONTRACTOR]} />}>
            <Route path="/contractor/dashboard" element={<ContractorDashboard />} />
            {/* More contractor routes will go here */}
          </Route>

          {/* ── FALLBACK ── */}
          <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
    </LanguageProvider>
  )
}

export default App