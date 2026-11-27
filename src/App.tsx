import { Navigate, Route, Routes } from 'react-router-dom'
import { PreRegistrationPage } from './pages/PreRegistration/PreRegistrationPage'
import { PreEnrollmentPage } from './pages/PreEnrollment/PreEnrollmentPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PreRegistrationPage />} />
      <Route path="/pre-registration" element={<PreRegistrationPage />} />
      <Route path="/pre-enrollment" element={<PreEnrollmentPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
