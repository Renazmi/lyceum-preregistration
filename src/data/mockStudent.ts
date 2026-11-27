import type { Student } from '../types'

export const mockStudent: Student = {
  fullName: 'Juan Dela Cruz',
  studentId: '2026-0001',
  program: 'Bachelor of Science in Information Technology',
  yearLevel: 'First Year',
  academicYear: '2026–2027',
  semester: 'First Semester',
  institution: 'Lyceum of Capas',
  initials: 'JD',
}

export const DEMO_STUDENT_ID = '2026-0001'
export const DEMO_PASSWORD = 'student123'

export function credentialsMatch(studentId: string, password: string) {
  return studentId.trim() === DEMO_STUDENT_ID && password === DEMO_PASSWORD
}
