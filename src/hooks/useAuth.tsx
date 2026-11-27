import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { credentialsMatch, mockStudent } from '../data/mockStudent'
import type { Student } from '../types'

type AuthContextValue = {
  student: Student | null
  login: (studentId: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null)

  const login = useCallback((studentId: string, password: string) => {
    if (!credentialsMatch(studentId, password)) return false
    setStudent(mockStudent)
    return true
  }, [])

  const logout = useCallback(() => setStudent(null), [])

  const value = useMemo(() => ({ student, login, logout }), [student, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
