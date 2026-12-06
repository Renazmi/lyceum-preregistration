import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import type { PrivacyAcknowledgment } from '../../types/registration'
import { PrivacyNotice } from '../privacy/PrivacyNotice'
import { TextField } from './FormControls'
import { SignaturePad } from './SignaturePad'

export type { PrivacyAcknowledgment }

type StepPrivacyProps = {
  acknowledgment: PrivacyAcknowledgment
  onChange: (patch: Partial<PrivacyAcknowledgment>) => void
}

/**
 * Keeps legitimate name characters only (letters, spaces, periods, hyphens,
 * apostrophes) and converts everything to uppercase as the student types.
 */
export function formatFullName(value: string) {
  return value.replace(/[^\p{L} .'’-]/gu, '').toUpperCase()
}

export function StepPrivacy({ acknowledgment, onChange }: StepPrivacyProps) {
  const [nameTouched, setNameTouched] = useState(false)
  const [signatureCleared, setSignatureCleared] = useState(false)

  const nameError =
    nameTouched && acknowledgment.fullName.trim().length === 0
      ? 'Enter your complete full name to continue.'
      : undefined
  const signatureError =
    signatureCleared && !acknowledgment.signatureDataUrl
      ? 'Your signature was cleared. Please sign inside the box again to continue.'
      : undefined

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-[22px] leading-tight text-[#172554] sm:text-[26px]">
          Data Privacy Notice and Acknowledgment
        </h2>
        <p className="mt-2 max-w-4xl text-sm leading-6 text-[#64748B]">
          Please read the Data Privacy Notice carefully. By completing the fields below, you acknowledge that you have
          read and understood the notice.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1565C0]" />
        <div>
          <p className="text-sm font-semibold text-[#172554]">Your information is collected only for pre-registration.</p>
          <p className="mt-1 text-[13px] leading-5 text-[#475569]">
            Read the notice in full before you continue. Your name and signature below are required. This is a frontend
            demonstration — anything you type or sign stays in this browser tab and is never sent to the institution.
          </p>
        </div>
      </div>

      <PrivacyNotice />

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#1565C0]" />
          <p className="text-[13px] font-semibold tracking-[0.06em] text-[#172554] uppercase">Acknowledgment</p>
        </div>
        <p className="mt-1 text-xs leading-5 text-[#64748B]">
          By completing both fields, you acknowledge that you have read and understood the Data Privacy Notice above.
        </p>

        <div className="mt-4">
          <TextField
            id="acknowledgmentName"
            label="1. Student's Full Name"
            required
            value={acknowledgment.fullName}
            placeholder="ENTER YOUR COMPLETE FULL NAME"
            autoComplete="off"
            maxLength={120}
            error={nameError}
            hint="Letters, spaces, periods, hyphens, and apostrophes are accepted. Typed letters become uppercase automatically."
            onBlur={() => setNameTouched(true)}
            onChange={(event) => onChange({ fullName: formatFullName(event.target.value) })}
          />
        </div>

        <div className="mt-5">
          <p id="signature-label" className="flex items-center gap-1 text-[13px] font-semibold text-[#334155]">
            2. Digital Signature
            <span className="text-[#C62828]">*</span>
          </p>
          <p className="mt-1 mb-2 text-xs leading-5 text-[#64748B]">
            Please sign inside the box using your finger, stylus, mouse, or laptop touchpad.
          </p>
          <SignaturePad
            value={acknowledgment.signatureDataUrl}
            error={signatureError}
            onChange={(dataUrl) => {
              if (!dataUrl) setSignatureCleared(true)
              else setSignatureCleared(false)
              onChange({ signatureDataUrl: dataUrl ?? '' })
            }}
          />
        </div>
      </div>
    </div>
  )
}
