import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { DEMO_PASSWORD, DEMO_STUDENT_ID } from '../../data/mockStudent'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { readRememberedStudentId, writeRememberedStudentId } from '../../utils/rememberStudent'
import { LogoMark } from '../common/LogoMark'

type LoginFormProps = {
  onSuccess: () => void
  onForgot: () => void
}

export function LoginForm({ onSuccess, onForgot }: LoginFormProps) {
  const { login } = useAuth()
  const { push } = useToast()
  const remembered = readRememberedStudentId()
  const [studentId, setStudentId] = useState(remembered)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(Boolean(remembered))
  const [fieldError, setFieldError] = useState('')
  const [credentialError, setCredentialError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setCredentialError('')
    if (!studentId.trim() || !password) {
      setFieldError('Enter both your student ID and password.')
      return
    }
    setFieldError('')
    setLoading(true)
    window.setTimeout(() => {
      const accepted = login(studentId, password)
      setLoading(false)
      if (!accepted) {
        setCredentialError('The student ID or password is incorrect.')
        push('error', 'Sign-in failed. Check the demonstration credentials and try again.')
        return
      }
      writeRememberedStudentId(remember ? studentId.trim() : null)
      push('success', 'Signed in. Welcome to the pre-enrollment portal.')
      onSuccess()
    }, 700)
  }

  return (
    <div className="w-full max-w-[420px]">
      <LogoMark size="lg" />
      <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#C62828]">LYCEUM OF CAPAS</p>
      <p className="mt-1 text-sm font-semibold tracking-wide text-[#1565C0]">STUDENT PRE-ENROLLMENT PORTAL</p>
      <h1 className="mt-6 font-display text-[34px] leading-tight text-[#172554]">Welcome Back!</h1>
      <p className="mt-2 text-[15px] text-[#64748B]">Sign in to access your student pre-enrollment portal.</p>

      <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
        <div>
          <label htmlFor="student-id" className="mb-1.5 block text-sm font-semibold text-[#1E293B]">
            Student ID
          </label>
          <input
            id="student-id"
            value={studentId}
            onChange={(event) => setStudentId(event.target.value)}
            autoComplete="username"
            className="h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm outline-none transition focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
            placeholder="2026-0001"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-[#1E293B]">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 pr-11 text-sm outline-none transition focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E293B]"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {fieldError && <p className="text-sm text-[#DC2626]">{fieldError}</p>}
        {credentialError && (
          <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
            {credentialError}
          </p>
        )}

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-[#334155]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 accent-[#1565C0]"
            />
            Remember Me
          </label>
          <button type="button" onClick={onForgot} className="text-sm font-semibold text-[#1565C0] hover:text-[#0D47A1]">
            Forgot Password
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1565C0] text-sm font-semibold text-white transition hover:bg-[#0D47A1] disabled:cursor-wait disabled:bg-[#93C5FD]"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Signing in…' : 'Login'}
        </button>
      </form>

      <p className="mt-4 text-xs leading-5 text-[#64748B]">
        Please use your assigned student credentials to access the pre-enrollment portal.
      </p>
      <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs leading-5 text-[#475569]">
        Demonstration access — Student ID <span className="font-semibold text-[#172554]">{DEMO_STUDENT_ID}</span> ·
        Password <span className="font-semibold text-[#172554]">{DEMO_PASSWORD}</span>
      </div>
    </div>
  )
}
