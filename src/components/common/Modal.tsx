import { useEffect, useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const closeStack: (() => void)[] = []

type ModalProps = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  width?: string
  footer?: ReactNode
}

export function Modal({ open, title, onClose, children, width = 'max-w-xl', footer }: ModalProps) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    closeStack.push(onClose)
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const top = closeStack[closeStack.length - 1]
      if (top === onClose) onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      const index = closeStack.lastIndexOf(onClose)
      if (index >= 0) closeStack.splice(index, 1)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8">
      <button type="button" aria-label="Close dialog" className="absolute inset-0 bg-[#172554]/45" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex max-h-[min(760px,calc(100vh-64px))] w-full ${width} flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(23,37,84,0.18)]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <h2 id={titleId} className="font-display text-xl text-[#172554]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E293B]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
