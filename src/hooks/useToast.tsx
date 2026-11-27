import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import type { ToastTone } from '../types'

type ToastItem = {
  id: number
  tone: ToastTone
  message: string
}

type ToastContextValue = {
  push: (tone: ToastTone, message: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const push = useCallback((tone: ToastTone, message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setToasts((current) => [...current, { id, tone, message }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 4200)
  }, [])

  const dismiss = (id: number) => setToasts((current) => current.filter((toast) => toast.id !== id))

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed top-5 right-5 z-[80] flex w-[360px] flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(23,37,84,0.08)]"
          >
            {toast.tone === 'success' && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />}
            {toast.tone === 'error' && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />}
            {toast.tone === 'info' && <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1565C0]" />}
            <p className="flex-1 text-sm leading-5 text-[#1E293B]">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              className="rounded-md p-0.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E293B]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
