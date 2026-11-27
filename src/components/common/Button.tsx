import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'navy' | 'ghost' | 'outline'
  children: ReactNode
}

const variants = {
  primary: 'bg-[#1565C0] text-white hover:bg-[#0D47A1] disabled:bg-[#93C5FD]',
  navy: 'bg-[#172554] text-white hover:bg-[#0F1B3D] disabled:bg-[#94A3B8]',
  ghost: 'bg-transparent text-[#1565C0] hover:bg-[#E3F2FD]',
  outline: 'border border-[#E2E8F0] bg-white text-[#1E293B] hover:bg-[#F8FAFC]',
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
