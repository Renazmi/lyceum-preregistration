/**
 * MOCK ACADEMIC RECORDS ONLY.
 *
 * Invented demonstration grades for the old-student academic record verification
 * step. They live in the browser bundle and are never read from, or written to,
 * any database, API, or institutional system. Real eligibility must eventually be
 * computed on the server from Registrar-managed records.
 */

export type AcademicSubject = {
  code: string
  description: string
  units: number
  /** null means no final grade has been posted yet. */
  finalGrade: number | null
  remarks?: string
}

export type AcademicRecord = {
  studentId: string
  academicYear: string
  semester: string
  subjects: AcademicSubject[]
}

type Scenario = 'ALL_PASSED' | 'ONE_FAILED' | 'MULTIPLE_FAILED' | 'PENDING'

const BECED_SUBJECTS: AcademicSubject[] = [
  { code: 'ECE101', description: 'Foundations of Early Childhood Education', units: 3, finalGrade: null },
  { code: 'ECE102', description: 'Child Growth and Development', units: 3, finalGrade: null },
  { code: 'GEN101', description: 'Mathematics in the Modern World', units: 3, finalGrade: null },
  { code: 'GEN102', description: 'Purposive Communication', units: 3, finalGrade: null },
  { code: 'FIL101', description: 'Kontekstwalisadong Komunikasyon sa Filipino', units: 3, finalGrade: null },
  { code: 'PE101', description: 'Physical Education 1', units: 2, finalGrade: null },
  { code: 'NSTP101', description: 'National Service Training Program 1', units: 3, finalGrade: null },
]

const BPA_SUBJECTS: AcademicSubject[] = [
  { code: 'PA101', description: 'Introduction to Public Administration', units: 3, finalGrade: null },
  { code: 'PA102', description: 'Philippine Administrative System', units: 3, finalGrade: null },
  { code: 'GEN101', description: 'Mathematics in the Modern World', units: 3, finalGrade: null },
  { code: 'GEN102', description: 'Purposive Communication', units: 3, finalGrade: null },
  { code: 'FIL101', description: 'Kontekstwalisadong Komunikasyon sa Filipino', units: 3, finalGrade: null },
  { code: 'PE101', description: 'Physical Education 1', units: 2, finalGrade: null },
  { code: 'NSTP101', description: 'National Service Training Program 1', units: 3, finalGrade: null },
]

/** Scenario per demonstration Student ID. Other IDs in the test range pass everything. */
const SCENARIOS: Record<string, Scenario> = {
  '201172223': 'ALL_PASSED',
  '201172224': 'ONE_FAILED',
  '201172225': 'MULTIPLE_FAILED',
  '201172226': 'PENDING',
}

export const DEMO_ACADEMIC_RECORDS: { studentId: string; label: string }[] = [
  { studentId: '201172223', label: 'all subjects passed (includes a grade of exactly 75)' },
  { studentId: '201172224', label: 'one failed subject' },
  { studentId: '201172225', label: 'multiple failed subjects' },
  { studentId: '201172226', label: 'one pending grade' },
]

function buildSubjects(studentId: string, departmentOverride?: 'BECED' | 'BPA'): AcademicSubject[] {
  const index = Number(studentId) - Number('201172223')
  const department = departmentOverride ?? (index % 2 === 0 ? 'BECED' : 'BPA')
  const template = department === 'BECED' ? BECED_SUBJECTS : BPA_SUBJECTS
  const drift = index % 7
  const subjects: AcademicSubject[] = template.map((subject, position) => ({
    ...subject,
    finalGrade: 82 + ((position * 3 + drift) % 12),
  }))

  const scenario = SCENARIOS[studentId] ?? 'ALL_PASSED'
  if (scenario === 'ONE_FAILED') {
    subjects[2] = { ...subjects[2], finalGrade: 74 }
  } else if (scenario === 'MULTIPLE_FAILED') {
    subjects[1] = { ...subjects[1], finalGrade: 73 }
    subjects[2] = { ...subjects[2], finalGrade: 70 }
  } else if (scenario === 'PENDING') {
    subjects[4] = { ...subjects[4], finalGrade: null, remarks: 'PENDING' }
  } else {
    subjects[subjects.length - 1] = { ...subjects[subjects.length - 1], finalGrade: 75 }
  }

  return subjects
}

/** Simulated Registrar lookup. No network request and no real student data are involved. */
export function retrieveMockAcademicRecord(
  studentId: string,
  department?: 'BECED' | 'BPA',
): Promise<AcademicRecord | null> {
  const trimmed = studentId.trim()
  const numeric = Number(trimmed)
  const inRange = /^\d{9}$/.test(trimmed) && numeric >= 201172223 && numeric <= 201172999

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        inRange
          ? {
              studentId: trimmed,
              academicYear: '2026–2027',
              semester: 'First Semester',
              subjects: buildSubjects(trimmed, department),
            }
          : null,
      )
    }, 700)
  })
}
