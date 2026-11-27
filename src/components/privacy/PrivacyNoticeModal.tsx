import { Modal } from '../common/Modal'
import { PrivacyNotice } from './PrivacyNotice'

type PrivacyNoticeModalProps = {
  open: boolean
  onClose: () => void
}

export function PrivacyNoticeModal({ open, onClose }: PrivacyNoticeModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Data Privacy Notice" width="max-w-3xl">
      <PrivacyNotice />
    </Modal>
  )
}
