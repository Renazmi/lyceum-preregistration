import { useCallback, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ContactModal } from '../../components/common/ContactModal'
import { TermsModal } from '../../components/common/TermsModal'
import { EnrollmentNotices } from '../../components/enrollment/EnrollmentNotices'
import { PrivacyReminder } from '../../components/enrollment/PrivacyReminder'
import { ProcessOverview } from '../../components/enrollment/ProcessOverview'
import { StartPreEnrollment } from '../../components/enrollment/StartPreEnrollment'
import { WelcomeSection } from '../../components/enrollment/WelcomeSection'
import { FooterLinks } from '../../components/layout/FooterLinks'
import { InstitutionalStripe } from '../../components/layout/InstitutionalStripe'
import { TopBar } from '../../components/layout/TopBar'
import { PrivacyNoticeModal } from '../../components/privacy/PrivacyNoticeModal'
import { initialNotifications } from '../../data/mockAnnouncements'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'

export function PreEnrollmentPage() {
  const { student, logout } = useAuth()
  const { push } = useToast()
  const navigate = useNavigate()
  const [readIds, setReadIds] = useState<string[]>([])
  const [notifications, setNotifications] = useState(initialNotifications)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [reference, setReference] = useState('')

  const closePrivacy = useCallback(() => setPrivacyOpen(false), [])
  const closeTerms = useCallback(() => setTermsOpen(false), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  if (!student) return <Navigate to="/" replace />

  const signOut = () => {
    logout()
    push('info', 'You have signed out of the pre-enrollment portal.')
    navigate('/')
  }

  return (
    <div className="min-h-screen min-w-[1200px] bg-[#F8FAFC]">
      <InstitutionalStripe />
      <TopBar
        student={student}
        notifications={notifications}
        readIds={readIds}
        onMarkRead={(id) => setReadIds((current) => (current.includes(id) ? current : [...current, id]))}
        onMarkAll={() => setReadIds(notifications.map((item) => item.id))}
        onClear={() => {
          setNotifications([])
          setReadIds([])
        }}
        onLogout={signOut}
      />
      <main className="mx-auto flex max-w-[1240px] flex-col gap-5 px-8 py-6">
        <WelcomeSection student={student} />
        <ProcessOverview started={started} />
        <EnrollmentNotices />
        <StartPreEnrollment
          started={started}
          reference={reference}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onStarted={(nextReference) => {
            setStarted(true)
            setReference(nextReference)
            push('success', `Your pre-enrollment has started. Reference ${nextReference}.`)
          }}
        />
        <PrivacyReminder onOpen={() => setPrivacyOpen(true)} />
      </main>
      <footer className="mx-auto max-w-[1240px] px-8 pt-2 pb-6">
        <FooterLinks
          onPrivacy={() => setPrivacyOpen(true)}
          onTerms={() => setTermsOpen(true)}
          onContact={() => setContactOpen(true)}
        />
        <p className="mt-2 text-xs text-[#94A3B8]">
          Frontend prototype for demonstration. Not a live enrollment system.
        </p>
      </footer>
      <PrivacyNoticeModal open={privacyOpen} onClose={closePrivacy} />
      <TermsModal open={termsOpen} onClose={closeTerms} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  )
}
