import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'
import { normalizePhone } from '../../utils/registrationValidation'

export function controlClass(error?: string) {
  return `h-11 w-full rounded-lg border bg-white px-3 text-sm text-[#1E293B] outline-none transition placeholder:text-[#94A3B8] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/15 ${
    error ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#CBD5E1]'
  }`
}

type FieldBaseProps = {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  className?: string
}

function FieldLabel({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className="mb-1.5 flex items-center gap-1 text-[13px] font-semibold text-[#334155]">
      {label}
      {required && (
        <span className="text-[#C62828]" aria-hidden>
          *
        </span>
      )}
      {required && <span className="sr-only">(required)</span>}
    </label>
  )
}

function FieldMessage({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (error) {
    return (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-[#DC2626]">
        {error}
      </p>
    )
  }
  if (hint) return <p className="mt-1 text-xs text-[#64748B]">{hint}</p>
  return null
}

export function TextField({
  id,
  label,
  required,
  error,
  hint,
  className = '',
  ...props
}: FieldBaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} required={required} />
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass(error)}
        {...props}
      />
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  )
}

type SelectFieldProps = FieldBaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    options: readonly string[]
    placeholder?: string
  }

export function SelectField({
  id,
  label,
  required,
  error,
  hint,
  className = '',
  options,
  placeholder = 'Select an option',
  ...props
}: SelectFieldProps) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} required={required} />
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass(error)}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  )
}

type PhoneFieldProps = FieldBaseProps & {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function PhoneField({ id, label, required, error, hint, className = '', value, onChange, disabled }: PhoneFieldProps) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} required={required} />
      <div
        className={`flex h-11 items-center overflow-hidden rounded-lg border bg-white focus-within:ring-2 focus-within:ring-[#1565C0]/15 ${
          error ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#CBD5E1]'
        }`}
      >
        <span className="flex h-full items-center border-r border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#475569]">
          +63
        </span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          disabled={disabled}
          value={value}
          onChange={(event) => onChange(normalizePhone(event.target.value))}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder="917 123 4567"
          className="h-full w-full bg-transparent px-3 text-sm text-[#1E293B] outline-none placeholder:text-[#94A3B8]"
        />
      </div>
      <FieldMessage id={id} error={error} hint={hint ?? 'Philippine mobile number. Enter the 10 digits after +63.'} />
    </div>
  )
}

type FormSectionProps = {
  index: number
  title: string
  description: string
  children: ReactNode
}

export function FormSection({ index, title, description, children }: FormSectionProps) {
  return (
    <fieldset className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-start gap-3 border-b border-[#F1F5F9] pb-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3F2FD] text-sm font-bold text-[#1565C0]">
          {index}
        </span>
        <div>
          <h3 className="text-base font-semibold text-[#172554]">{title}</h3>
          <p className="mt-0.5 text-xs leading-5 text-[#64748B]">{description}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </fieldset>
  )
}
