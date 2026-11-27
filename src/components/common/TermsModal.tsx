import { Modal } from '../common/Modal'
import { Button } from '../common/Button'

type TermsModalProps = {
  open: boolean
  onClose: () => void
}

const pending = [
  'Acceptable use of the student portal',
  'Student responsibilities when submitting information',
  'Availability and limitations of the pre-enrollment service',
]

export function TermsModal({ open, onClose }: TermsModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Terms and Conditions"
      footer={
        <div className="flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      }
    >
      <div className="space-y-3 text-sm leading-6 text-[#334155]">
        <p>
          The official terms and conditions of the Lyceum of Capas Student Pre-Enrollment Portal are not issued in this
          prototype. They must be prepared and approved by the institution before production use.
        </p>
        <ul className="space-y-2">
          {pending.map((item) => (
            <li key={item} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
              <span className="font-medium text-[#172554]">{item}</span>
              <span className="mt-0.5 block text-xs text-[#64748B]">Pending institutional approval</span>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  )
}
