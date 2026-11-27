import { useState, type FormEvent } from 'react'
import { Modal } from '../common/Modal'
import { Button } from '../common/Button'
import { useToast } from '../../hooks/useToast'

type ForgotPasswordModalProps = {
  open: boolean
  onClose: () => void
}

export function ForgotPasswordModal({ open, onClose }: ForgotPasswordModalProps) {
  const { push } = useToast()
  const [studentId, setStudentId] = useState('')
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!studentId.trim()) {
      setError('Enter your student ID to continue.')
      return
    }
    setError('')
    push(
      'info',
      'Password reset is not available in this prototype. Use the demonstration credentials on the sign-in page.',
    )
    setStudentId('')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Forgot Password"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="forgot-password-form">
            Request reset instructions
          </Button>
        </div>
      }
    >
      <form id="forgot-password-form" onSubmit={submit} className="space-y-3">
        <p className="text-sm leading-6 text-[#334155]">
          Enter your student ID. In a live system, the Registrar would send reset instructions through your official
          contact. This prototype does not send email and does not change a password.
        </p>
        <label className="block text-sm font-semibold text-[#1E293B]" htmlFor="reset-student-id">
          Student ID
        </label>
        <input
          id="reset-student-id"
          value={studentId}
          onChange={(event) => setStudentId(event.target.value)}
          className="h-11 w-full rounded-lg border border-[#E2E8F0] px-3 text-sm outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
          placeholder="2026-0001"
        />
        {error && <p className="text-sm text-[#DC2626]">{error}</p>}
      </form>
    </Modal>
  )
}
