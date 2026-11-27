import { useCallback, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ContactModal } from '../../components/common/ContactModal'
import { TermsModal } from '../../components/common/TermsModal'
import { BrandPanel } from '../../components/login/BrandPanel'
import { ForgotPasswordModal } from '../../components/login/ForgotPasswordModal'
import { LoginForm } from '../../components/login/LoginForm'
import { FooterLinks } from '../../components/layout/FooterLinks'
import { InstitutionalStripe } from '../../components/layout/InstitutionalStripe'
import { PrivacyNoticeModal } from '../../components/privacy/PrivacyNoticeModal'
import { useAuth } from '../../hooks/useAuth'

export function LoginPage() {
  const { student } = useAuth()
  const navigate = useNavigate()
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  const closePrivacy = useCallback(() => setPrivacyOpen(false), [])
  const closeTerms = useCallback(() => setTermsOpen(false), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeForgot = useCallback(() => setForgotOpen(false), [])

  if (student) return <Navigate to="/pre-enrollment" replace />

  return (
    <div className="min-h-screen min-w-[1200px] bg-white">
      <InstitutionalStripe />
      <div className="grid min-h-[calc(100vh-6px)] grid-cols-[minmax(520px,5fr)_6fr]">
        <section className="flex flex-col">
          <div className="flex flex-1 items-center justify-center px-12 py-8">
            <LoginForm onSuccess={() => navigate('/pre-enrollment')} onForgot={() => setForgotOpen(true)} />
          </div>
          <footer className="border-t border-[#E2E8F0] px-10 py-4">
            <FooterLinks
              onPrivacy={() => setPrivacyOpen(true)}
              onTerms={() => setTermsOpen(true)}
              onContact={() => setContactOpen(true)}
            />
            <p className="mt-2 text-xs text-[#94A3B8]">
              Frontend prototype for demonstration. Not a live enrollment system.
            </p>
          </footer>
        </section>
        <BrandPanel />
      </div>
      <PrivacyNoticeModal open={privacyOpen} onClose={closePrivacy} />
      <TermsModal open={termsOpen} onClose={closeTerms} />
      <ContactModal open={contactOpen} onClose={closeContact} />
      <ForgotPasswordModal open={forgotOpen} onClose={closeForgot} />
    </div>
  )
}
