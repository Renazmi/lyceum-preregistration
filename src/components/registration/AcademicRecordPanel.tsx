import { AlertOctagon, AlertTriangle, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react'
import type { AcademicRecord, AcademicSubject } from '../../data/mockAcademicRecords'
import type { MockStudentRecord } from '../../data/mockRecords'
import { departmentLabel } from '../../types/registration'
import { PASSING_GRADE, subjectStatus, type EligibilityResult, type SubjectStatus } from '../../utils/academicEligibility'

type AcademicRecordPanelProps = {
  academic: AcademicRecord
  record: MockStudentRecord
  result: EligibilityResult
}

const STATUS_STYLES: Record<SubjectStatus, string> = {
  PASSED: 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]',
  FAILED: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]',
  PENDING: 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]',
}

function StatusBadge({ status, label }: { status: SubjectStatus; label?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${STATUS_STYLES[status]}`}
    >
      {label ?? status}
    </span>
  )
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
      <p className="text-[10px] font-semibold tracking-wide text-[#64748B] uppercase">{label}</p>
      <p className="mt-0.5 text-[13px] font-medium break-words text-[#1E293B]">{value || '—'}</p>
    </div>
  )
}

function Stat({ label, value, tone }: { label: string; value: string | number; tone?: 'danger' }) {
  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5">
      <p className="text-[10px] font-semibold tracking-wide text-[#64748B] uppercase">{label}</p>
      <p className={`mt-1 text-lg leading-none font-semibold ${tone === 'danger' ? 'text-[#B91C1C]' : 'text-[#172554]'}`}>
        {value}
      </p>
    </div>
  )
}

function subjectGradeLabel(subject: AcademicSubject) {
  return subject.finalGrade === null ? '—' : String(subject.finalGrade)
}

export function AcademicRecordPanel({ academic, record, result }: AcademicRecordPanelProps) {
  const studentName = `${record.details.firstName} ${record.details.middleName} ${record.details.lastName}`
    .replace(/\s+/g, ' ')
    .trim()

  const isEligible = result.status === 'ELIGIBLE'
  const isFailed = result.status === 'NOT_ELIGIBLE'
  const totalUnits = academic.subjects.reduce((total, subject) => total + subject.units, 0)

  return (
    <div id="academic-record" className="space-y-4">
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3">
          <h3 className="text-base font-semibold text-[#172554]">Academic record and curriculum</h3>
          <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold text-[#64748B]">
            LOCAL MOCK RECORD · READ ONLY
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCell label="Student ID Number" value={academic.studentId} />
          <InfoCell label="Student Name" value={studentName} />
          <InfoCell label="Student Department" value={departmentLabel(record.department)} />
          <InfoCell label="Course / Program" value={record.program} />
          <InfoCell label="Year Level" value={record.yearLevel} />
          <InfoCell label="Academic Year" value={academic.academicYear} />
          <InfoCell label="Semester" value={academic.semester} />
          <InfoCell label="Passing Grade" value={String(PASSING_GRADE)} />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] text-[10px] tracking-wide text-[#64748B] uppercase">
                <th className="border-y border-[#E2E8F0] px-3 py-2 font-semibold">Subject Code</th>
                <th className="border-y border-[#E2E8F0] px-3 py-2 font-semibold">Subject Description</th>
                <th className="border-y border-[#E2E8F0] px-3 py-2 font-semibold">Prerequisites</th>
                <th className="border-y border-[#E2E8F0] px-3 py-2 text-center font-semibold">Units</th>
                <th className="border-y border-[#E2E8F0] px-3 py-2 text-center font-semibold">Final Grade</th>
                <th className="border-y border-[#E2E8F0] px-3 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {academic.subjects.map((subject) => {
                const status = subjectStatus(subject)
                return (
                  <tr key={subject.code} className={status === 'FAILED' ? 'bg-[#FEF2F2]/60' : 'bg-white'}>
                    <td className="border-b border-[#F1F5F9] px-3 py-2 font-semibold text-[#172554]">{subject.code}</td>
                    <td className="border-b border-[#F1F5F9] px-3 py-2 text-[#334155]">{subject.description}</td>
                    <td className="border-b border-[#F1F5F9] px-3 py-2 text-xs text-[#64748B] whitespace-nowrap">
                      {subject.prerequisites}
                    </td>
                    <td className="border-b border-[#F1F5F9] px-3 py-2 text-center text-[#475569]">{subject.units}</td>
                    <td
                      className={`border-b border-[#F1F5F9] px-3 py-2 text-center font-semibold ${
                        status === 'FAILED' ? 'text-[#B91C1C]' : 'text-[#1E293B]'
                      }`}
                    >
                      {subjectGradeLabel(subject)}
                    </td>
                    <td className="border-b border-[#F1F5F9] px-3 py-2">
                      <StatusBadge status={status} label={status === 'PENDING' ? (subject.remarks ?? 'PENDING') : undefined} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="bg-[#F8FAFC] text-[11px] font-semibold tracking-wide text-[#475569] uppercase">
                <td className="border-t border-[#E2E8F0] px-3 py-2" colSpan={3}>
                  Total units for this term
                </td>
                <td className="border-t border-[#E2E8F0] px-3 py-2 text-center">{totalUnits}</td>
                <td className="border-t border-[#E2E8F0] px-3 py-2" />
                <td className="border-t border-[#E2E8F0] px-3 py-2" />
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-2 text-xs leading-5 text-[#64748B]">
          A grade of {PASSING_GRADE} or higher is PASSED; below {PASSING_GRADE} is FAILED. Statuses are computed from the
          posted grade and cannot be edited here. Subjects without a final grade are flagged for Registrar verification.
        </p>
      </section>

      {isEligible && (
        <section className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
            <div>
              <h3 className="text-base font-semibold text-[#166534]">Academic Verification Successful</h3>
              <p className="mt-1 text-sm leading-6 text-[#166534]">
                Your academic records have been successfully verified. Based on your available academic records, you are
                eligible to proceed with pre-enrollment.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="Subjects evaluated" value={result.total} />
            <Stat label="Subjects passed" value={result.passed} />
            <Stat label="Failed subjects" value={result.failed} tone={result.failed > 0 ? 'danger' : undefined} />
            <Stat label="Eligibility status" value="ELIGIBLE" />
          </div>

          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#16A34A] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            ELIGIBLE FOR PRE-ENROLLMENT
          </p>
        </section>
      )}

      {isFailed && (
        <section role="alert" className="rounded-xl border-2 border-[#FECACA] bg-[#FEF2F2] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
              <div>
                <h3 className="text-base font-semibold text-[#991B1B]">Pre-Enrollment Not Allowed</h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-[#B91C1C]">
                  Your pre-enrollment cannot proceed because your academic records indicate that you have failed one or
                  more subjects. Students with failed subjects are currently not eligible to continue with the
                  pre-enrollment process.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white">
              NOT ELIGIBLE FOR PRE-ENROLLMENT
            </span>
          </div>

          <div className="mt-4 rounded-lg border border-[#FECACA] bg-white px-4 py-3">
            <p className="text-[11px] font-semibold tracking-wide text-[#991B1B] uppercase">Failed subjects</p>
            <ul className="mt-2 space-y-1.5">
              {result.failedSubjects.map((subject) => (
                <li key={subject.code} className="flex flex-wrap items-center gap-2 text-sm text-[#7F1D1D]">
                  <span className="font-semibold">{subject.code}</span>
                  <span aria-hidden="true">–</span>
                  <span>{subject.description}</span>
                  <span aria-hidden="true">–</span>
                  <span className="font-semibold">Grade: {subject.finalGrade}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-3 text-sm leading-6 text-[#991B1B]">
            Please visit or contact the Registrar&apos;s Office for assistance regarding your academic standing and
            enrollment eligibility.
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="Subjects evaluated" value={result.total} />
            <Stat label="Subjects passed" value={result.passed} />
            <Stat label="Failed subjects" value={result.failed} tone="danger" />
            <Stat label="Pending grades" value={result.pending} />
          </div>
        </section>
      )}

      {result.status === 'REGISTRAR_REVIEW' && (
        <section role="alert" className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
            <div>
              <h3 className="text-base font-semibold text-[#92400E]">Registrar Verification Required</h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-[#92400E]">
                One or more subjects have no final grade yet. Pending or incomplete grades are not treated as failures,
                but they cannot be approved automatically. Please contact the Registrar&apos;s Office to have these grades
                resolved before you continue.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-[#FDE68A] bg-white px-4 py-3">
            <p className="text-[11px] font-semibold tracking-wide text-[#92400E] uppercase">Subjects awaiting a grade</p>
            <ul className="mt-2 space-y-1.5">
              {result.pendingSubjects.map((subject) => (
                <li key={subject.code} className="flex flex-wrap items-center gap-2 text-sm text-[#78350F]">
                  <span className="font-semibold">{subject.code}</span>
                  <span aria-hidden="true">–</span>
                  <span>{subject.description}</span>
                  <Clock3 className="h-3.5 w-3.5" />
                  <span className="font-semibold">{subject.remarks ?? 'PENDING'}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#92400E]">
              <Clock3 className="h-3.5 w-3.5" />
              PENDING REGISTRAR VERIFICATION
            </span>
            <span className="text-xs text-[#92400E]">
              {result.passed} of {result.total} subjects already passed · {result.pending} awaiting a grade
            </span>
          </div>
        </section>
      )}
    </div>
  )
}
