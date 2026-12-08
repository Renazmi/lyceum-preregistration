/**
 * MOCK ACADEMIC RECORDS ONLY.
 *
 * Invented demonstration grades for the old-student academic record verification
 * step. They live in the browser bundle and are never read from, or written to,
 * any database, API, or institutional system. The subjects themselves come from the
 * official BECED and BPA curricula in `curriculum.ts`; only the grades are invented.
 * Real eligibility must eventually be computed on the server from Registrar-managed records.
 */

import { getCurriculumTerm } from './curriculum'
import { mockYearLevel } from './mockRecords'

export type AcademicSubject = {
  code: string
  description: string
  units: number
  prerequisites: string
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

function applyScenario(subjects: AcademicSubject[], scenario: Scenario): AcademicSubject[] {
  if (subjects.length === 0) return subjects

  const next = subjects.map((subject) => ({ ...subject }))
  const at = (position: number) => position % next.length

  if (scenario === 'ONE_FAILED') {
    next[at(2)] = { ...next[at(2)], finalGrade: 74 }
  } else if (scenario === 'MULTIPLE_FAILED') {
    next[at(1)] = { ...next[at(1)], finalGrade: 73 }
    next[at(2)] = { ...next[at(2)], finalGrade: 70 }
  } else if (scenario === 'PENDING') {
    next[at(4)] = { ...next[at(4)], finalGrade: null, remarks: 'PENDING' }
  } else {
    const last = next.length - 1
    next[last] = { ...next[last], finalGrade: 75 }
  }

  return next
}

/** Builds grades for the curriculum term of the student's program and year level. */
function buildSubjects(studentId: string, department: 'BECED' | 'BPA'): AcademicSubject[] {
  const term = getCurriculumTerm(department, mockYearLevel(studentId), 'First Semester')
  const index = Number(studentId) - Number('201172223')
  const drift = index % 5

  const graded: AcademicSubject[] = term.subjects.map((subject, position) => ({
    ...subject,
    finalGrade: 80 + ((position * 3 + drift) % 16),
  }))

  return applyScenario(graded, SCENARIOS[studentId] ?? 'ALL_PASSED')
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
              subjects: buildSubjects(trimmed, department ?? (numeric % 2 === 0 ? 'BPA' : 'BECED')),
            }
          : null,
      )
    }, 700)
  })
}
