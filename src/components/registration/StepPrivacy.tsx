import { ShieldCheck } from 'lucide-react'
import { PrivacyNotice } from '../privacy/PrivacyNotice'

export type PrivacyConsent = { read: boolean; consent: boolean }

type StepPrivacyProps = {
  consent: PrivacyConsent
  onToggle: (key: keyof PrivacyConsent, value: boolean) => void
}

const agreements: { key: keyof PrivacyConsent; text: string }[] = [
  { key: 'read', text: 'I have read and understood the Data Privacy Notice.' },
  {
    key: 'consent',
    text: 'I voluntarily consent to the collection and processing of my personal information for the stated purposes.',
  },
]

export function StepPrivacy({ consent, onToggle }: StepPrivacyProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1565C0]" />
        <div>
          <p className="text-sm font-semibold text-[#172554]">Your information is collected only for pre-registration.</p>
          <p className="mt-1 text-[13px] leading-5 text-[#475569]">
            Read the notice in full before you continue. Both acknowledgements below are required, and neither is
            pre-selected. This is a frontend demonstration — anything you type stays in this browser tab and is never
            sent to the institution.
          </p>
        </div>
      </div>

      <div>
        <PrivacyNotice />
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
        <p className="text-[13px] font-semibold text-[#172554]">Required acknowledgements</p>
        <div className="mt-3 space-y-2">
          {agreements.map((agreement) => (
            <label
              key={agreement.key}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 text-sm leading-5 transition ${
                consent[agreement.key]
                  ? 'border-[#1565C0] bg-white text-[#1E293B]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1]'
              }`}
            >
              <input
                type="checkbox"
                checked={consent[agreement.key]}
                onChange={(event) => onToggle(agreement.key, event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#1565C0]"
              />
              <span>
                {agreement.text}
                <span className="ml-1 font-semibold text-[#C62828]">*</span>
              </span>
            </label>
          ))}
        </div>
        {!consent.read || !consent.consent ? (
          <p className="mt-3 text-xs text-[#64748B]">
            Both acknowledgements must be selected before you can continue.
          </p>
        ) : (
          <p className="mt-3 text-xs font-semibold text-[#15803D]">
            Both acknowledgements are selected. You may continue.
          </p>
        )}
      </div>
    </div>
  )
}
