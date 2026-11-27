import { Lock } from 'lucide-react'
import { Button } from '../common/Button'

type PrivacyReminderProps = {
  onOpen: () => void
}

export function PrivacyReminder({ onOpen }: PrivacyReminderProps) {
  return (
    <section className="flex items-center justify-between gap-6 rounded-xl border border-[#E2E8F0] bg-white px-6 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFEBEE] text-[#C62828]">
          <Lock className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-[#172554]">Your Privacy Matters</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-[#64748B]">
            Your personal information is intended for authorized educational and enrollment purposes. Please ensure that
            your information is accurate and protect your account credentials.
          </p>
        </div>
      </div>
      <Button variant="outline" onClick={onOpen} className="shrink-0">
        Read Data Privacy Notice
      </Button>
    </section>
  )
}
