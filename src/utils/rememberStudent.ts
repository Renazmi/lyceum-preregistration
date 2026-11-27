const REMEMBER_KEY = 'loc.rememberedStudentId'

export function readRememberedStudentId() {
  try {
    return localStorage.getItem(REMEMBER_KEY) ?? ''
  } catch {
    return ''
  }
}

export function writeRememberedStudentId(studentId: string | null) {
  try {
    if (studentId) localStorage.setItem(REMEMBER_KEY, studentId)
    else localStorage.removeItem(REMEMBER_KEY)
  } catch {
    /* Demonstration only. Remember-me is optional and stores the student ID, never a password. */
  }
}
