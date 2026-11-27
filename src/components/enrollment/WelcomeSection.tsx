import { Shield } from 'lucide-react'
import type { Student } from '../../types'

type WelcomeSectionProps = {
  student: Student
}

const facts = (student: Student) => [
  { label: 'Student Name', value: student.fullName },
  { label: 'Student ID', value: student.studentId },
  { label: 'Program', value: student.program },
  { label: 'Year Level', value: student.yearLevel },
]

export function WelcomeSection({ student }: WelcomeSectionProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-[1fr_240px]">
        <div className="px-7 py-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C62828]">
            ACADEMIC YEAR {student.academicYear} · {student.semester.toUpperCase()}
          </p>
          <h1 className="mt-2 font-display text-[34px] leading-tight text-[#172554]">Welcome to Student Pre-Enrollment</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#64748B]">
            Begin your pre-enrollment process for Academic Year 2026–2027. Review your student information, prepare
            your requirements, and proceed with your application.
          </p>
          <dl className="mt-5 grid grid-cols-4 gap-3">
            {facts(student).map((fact) => (
              <div key={fact.label} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5">
                <dt className="text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">{fact.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#1E293B]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="flex flex-col items-center justify-center border-l border-[#E2E8F0] bg-[#F8FAFC] px-6 py-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#E3F2FD] text-2xl font-semibold text-[#1565C0]">
            {student.initials}
          </div>
          <p className="mt-3 text-[11px] font-medium tracking-wide text-[#64748B] uppercase">Photo placeholder</p>
          <p className="mt-2 text-sm font-semibold text-[#172554]">{student.fullName}</p>
          <p className="text-xs text-[#64748B]">{student.studentId}</p>
        </aside>
      </div>
      <div className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white px-7 py-2.5 text-xs text-[#64748B]">
        <Shield className="h-3.5 w-3.5 text-[#1565C0]" />
        Signed in to {student.institution}. This record is shown for your pre-enrollment only.
      </div>
    </section>
  )
}
