import { Building2, Mail, UserRound } from 'lucide-react'
import { Modal } from '../common/Modal'
import { Button } from '../common/Button'

type ContactModalProps = {
  open: boolean
  onClose: () => void
}

const contacts = [
  { label: 'Office', value: "Registrar's Office", icon: Building2 },
  { label: 'Contact person', value: '[Official Registrar Name]', icon: UserRound },
  { label: 'Email', value: '[Official Registrar Email]', icon: Mail },
  { label: 'Address', value: '[Official Office Address]', icon: Building2 },
]

export function ContactModal({ open, onClose }: ContactModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Contact the Registrar"
      footer={
        <div className="flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      }
    >
      <p className="text-sm leading-6 text-[#334155]">
        Use the Registrar&apos;s Office for questions about pre-enrollment. The details below are placeholders and must
        be confirmed by Lyceum of Capas. This prototype does not send a message.
      </p>
      <dl className="mt-4 space-y-2">
        {contacts.map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] px-3 py-2.5">
            <item.icon className="h-4 w-4 text-[#1565C0]" />
            <dt className="w-32 text-sm text-[#64748B]">{item.label}</dt>
            <dd className="text-sm font-medium text-[#1E293B]">{item.value}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
