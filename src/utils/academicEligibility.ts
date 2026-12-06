import type { AcademicRecord, AcademicSubject } from '../data/mockAcademicRecords'

export const PASSING_GRADE = 75

export type SubjectStatus = 'PASSED' | 'FAILED' | 'PENDING'
export type EligibilityStatus = 'ELIGIBLE' | 'NOT_ELIGIBLE' | 'REGISTRAR_REVIEW'

export type EligibilityResult = {
  status: EligibilityStatus
  total: number
  passed: number
  failed: number
  pending: number
  failedSubjects: AcademicSubject[]
  pendingSubjects: AcademicSubject[]
}

/** Status is always derived from the posted grade, never stored or entered by hand. */
export function subjectStatus(subject: AcademicSubject): SubjectStatus {
  if (subject.finalGrade === null || Number.isNaN(subject.finalGrade)) return 'PENDING'
  return subject.finalGrade >= PASSING_GRADE ? 'PASSED' : 'FAILED'
}

export function evaluateAcademicRecord(record: AcademicRecord): EligibilityResult {
  const failedSubjects = record.subjects.filter((subject) => subjectStatus(subject) === 'FAILED')
  const pendingSubjects = record.subjects.filter((subject) => subjectStatus(subject) === 'PENDING')
  const passed = record.subjects.filter((subject) => subjectStatus(subject) === 'PASSED').length

  const status: EligibilityStatus =
    failedSubjects.length > 0
      ? 'NOT_ELIGIBLE'
      : pendingSubjects.length > 0 || record.subjects.length === 0
        ? 'REGISTRAR_REVIEW'
        : 'ELIGIBLE'

  return {
    status,
    total: record.subjects.length,
    passed,
    failed: failedSubjects.length,
    pending: pendingSubjects.length,
    failedSubjects,
    pendingSubjects,
  }
}
