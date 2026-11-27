import { useCallback, useState } from 'react'
import { Shield } from 'lucide-react'
import { Button } from '../common/Button'
import { Modal } from '../common/Modal'

type StartPreEnrollmentProps = {
  started: boolean
  reference: string
  onOpenPrivacy: () => void
  onStarted: (reference: string) => void
}

const MOCK_REFERENCE = 'LOC-PE-2026-1048'

export function StartPreEnrollment({ started, reference, onOpenPrivacy, onStarted }: StartPreEnrollmentProps) {
  const [open, setOpen] = useState(false)
  const [acknowledged, setAcknowledged] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    setAcknowledged(false)
  }, [])

  return (
    <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-8 border-l-4 border-[#C62828] px-6 py-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C62828]">APPLICATION</p>
          <h2 className="mt-1 text-lg font-semibold text-[#172554]">Start your pre-enrollment</h2>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[#64748B]">
            You are about to begin the pre-enrollment application for Academic Year 2026–2027. This demonstration stays
            on this page and does not submit an application to the Registrar.
          </p>
        </div>
        {started ? (
          <div className="max-w-sm rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3">
            <p className="text-sm font-semibold text-[#166534]">Pre-enrollment started</p>
            <p className="mt-1 text-xs leading-5 text-[#166534]">
              Mock reference {reference}. Further enrollment steps are not part of this screen.
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="h-12 shrink-0 rounded-lg bg-[#1565C0] px-8 text-sm font-semibold tracking-wide text-white shadow-[inset_0_-3px_0_#C62828] transition hover:bg-[#0D47A1]"
          >
            START PRE-ENROLLMENT
          </button>
        )}
      </div>

      <Modal
        open={open}
        onClose={close}
        title="Begin Pre-Enrollment"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button
              disabled={!acknowledged}
              onClick={() => {
                onStarted(MOCK_REFERENCE)
                close()
              }}
            >
              Continue
            </Button>
          </div>
        }
      >
        <p className="text-sm leading-6 text-[#334155]">
          Are you ready to begin your pre-enrollment for Academic Year 2026–2027, First Semester? Please confirm that
          you have reviewed your student information and that your required documents are ready.
        </p>
        <label className="mt-4 flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 text-sm text-[#1E293B]">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(event) => setAcknowledged(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#1565C0]"
          />
          <span>I acknowledge that I have read and understood the Data Privacy Notice.</span>
        </label>
        <p className="mt-3 text-xs leading-5 text-[#64748B]">
          This acknowledgment confirms that you have read the notice. It is not a blanket consent for every form of
          data processing. Lyceum of Capas must determine the lawful basis for each processing activity. If consent is
          required for an optional activity, it should be requested separately and specifically.
        </p>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1565C0] hover:text-[#0D47A1]"
        >
          <Shield className="h-4 w-4" />
          Read Data Privacy Notice
        </button>
      </Modal>
    </section>
  )
}
