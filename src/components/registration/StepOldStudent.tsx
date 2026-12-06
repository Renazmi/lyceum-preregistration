import { AlertCircle, CheckCircle2, Loader2, Search } from 'lucide-react'
import type { AcademicRecord } from '../../data/mockAcademicRecords'
import { DEMO_ACADEMIC_RECORDS } from '../../data/mockAcademicRecords'
import type { MockStudentRecord } from '../../data/mockRecords'
import type { RegistrationDetails } from '../../types/registration'
import type { EligibilityResult } from '../../utils/academicEligibility'
import { composeAddress, formatPhone, type FieldErrors } from '../../utils/registrationValidation'
import { AcademicRecordPanel } from './AcademicRecordPanel'
import { AddressFields } from './AddressFields'
import { FormSection, PhoneField, controlClass } from './FormControls'

export type RetrievalStatus = 'idle' | 'loading' | 'success' | 'error'

type StepOldStudentProps = {
  studentId: string
  onStudentId: (value: string) => void
  status: RetrievalStatus
  record: MockStudentRecord | null
  academic: AcademicRecord | null
  result: EligibilityResult | null
  details: RegistrationDetails
  errors: FieldErrors
  onChange: (patch: Partial<RegistrationDetails>) => void
  onRetrieve: () => void
}

function ReadOnlyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
      <p className="text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">{label}</p>
      <p className="mt-0.5 text-sm text-[#1E293B]">{value || '—'}</p>
    </div>
  )
}

export function StepOldStudent({
  studentId,
  onStudentId,
  status,
  record,
  academic,
  result,
  details,
  errors,
  onChange,
  onRetrieve,
}: StepOldStudentProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#C62828]">OLD STUDENT REGISTRATION</p>
        <h3 className="mt-1 text-lg font-semibold text-[#172554]">Academic Record Verification</h3>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[#64748B]">
          Please enter your Student ID Number to retrieve your academic records. Your previous subject grades will be
          evaluated to determine your eligibility for the current pre-enrollment.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:w-72">
            <label htmlFor="oldStudentId" className="mb-1.5 flex items-center gap-1 text-[13px] font-semibold text-[#334155]">
              Student ID Number <span className="text-[#C62828]">*</span>
            </label>
            <input
              id="oldStudentId"
              value={studentId}
              inputMode="numeric"
              maxLength={9}
              autoComplete="off"
              onChange={(event) => onStudentId(event.target.value.replace(/\D/g, '').slice(0, 9))}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  if (status !== 'loading') onRetrieve()
                }
              }}
              placeholder="ENTER YOUR STUDENT ID"
              className={controlClass(status === 'error' ? 'error' : undefined)}
              aria-describedby="oldStudentId-help"
            />
          </div>
          <button
            type="button"
            onClick={onRetrieve}
            disabled={status === 'loading'}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1565C0] px-5 text-sm font-semibold text-white transition hover:bg-[#0D47A1] disabled:cursor-not-allowed disabled:bg-[#93C5FD] sm:w-auto"
          >
            {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {status === 'loading' ? 'Verifying…' : 'Verify Student ID'}
          </button>
        </div>

        <p id="oldStudentId-help" className="mt-2 text-xs leading-5 text-[#64748B]">
          Student ID must be exactly 9 digits. Demonstration only: records are generated from local mock data in this
          page. No database or institutional system is contacted, and these are not official Lyceum of Capas records.
        </p>

        <div className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
          <p className="text-[10px] font-semibold tracking-wide text-[#64748B] uppercase">Sample academic records</p>
          <ul className="mt-1 space-y-0.5 text-xs leading-5 text-[#475569]">
            {DEMO_ACADEMIC_RECORDS.map((sample) => (
              <li key={sample.studentId}>
                <span className="font-semibold text-[#172554]">{sample.studentId}</span> — {sample.label}
              </li>
            ))}
          </ul>
        </div>

        {status === 'error' && (
          <div role="alert" className="mt-4 flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
            <div>
              <p className="text-sm font-semibold text-[#991B1B]">
                Student record not found. Please check your Student ID Number or contact the Registrar&apos;s Office.
              </p>
              <p className="mt-0.5 text-xs leading-5 text-[#B91C1C]">
                No academic record was displayed, and you cannot continue until your identity and academic records are
                verified.
              </p>
            </div>
          </div>
        )}

        {status === 'success' && record && academic && (
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
            <div>
              <p className="text-sm font-semibold text-[#166534]">Academic record retrieved.</p>
              <p className="mt-0.5 text-xs leading-5 text-[#166534]">
                Grades come from local mock data in this page, not from a student database. Eligibility is calculated
                from the grades shown below. Nothing was retrieved from, or sent to, Lyceum of Capas.
              </p>
            </div>
          </div>
        )}
      </div>

      {status === 'success' && record && academic && result && (
        <>
          <AcademicRecordPanel academic={academic} record={record} result={result} />

          <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3">
              <h3 className="text-base font-semibold text-[#172554]">Retrieved student information</h3>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
                VERIFIED RECORD · READ ONLY
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <ReadOnlyRow label="Student ID" value={record.studentId} />
              <ReadOnlyRow label="Full Name" value={`${record.details.firstName} ${record.details.middleName} ${record.details.lastName}`.trim()} />
              <ReadOnlyRow label="Program" value={record.program} />
              <ReadOnlyRow label="Year Level" value={record.yearLevel} />
              <ReadOnlyRow label="Sex" value={record.details.sex} />
              <ReadOnlyRow label="Birthday" value={record.details.birthday} />
              <ReadOnlyRow label="Place of Birth" value={record.details.placeOfBirth} />
              <ReadOnlyRow label="Religion" value={record.details.religion} />
              <ReadOnlyRow label="Nationality" value={record.details.nationality} />
              <div className="sm:col-span-2 lg:col-span-3">
                <ReadOnlyRow label="Address on record" value={composeAddress(record.details)} />
              </div>
              <ReadOnlyRow label="Guardian" value={record.details.guardianName} />
              <ReadOnlyRow label="Guardian Contact" value={formatPhone(record.details.guardianContact)} />
              <ReadOnlyRow label="Father / Mother" value={`${record.details.fatherName} / ${record.details.motherName}`} />
            </div>
            <p className="mt-3 text-xs text-[#64748B]">Fields in this panel cannot be edited on this screen.</p>
          </section>

          <FormSection
            index={1}
            title="Correct your contact and address details"
            description="Only contact information and address may be updated here. Other record changes must be requested from the Registrar."
          >
            <PhoneField
              id="contactNumber"
              label="Contact Number"
              required
              className="sm:col-span-2"
              value={details.contactNumber}
              error={errors.contactNumber}
              onChange={(contactNumber) => onChange({ contactNumber })}
            />
            <p className="self-end text-xs leading-5 text-[#64748B]">Formatted as a Philippine mobile number with +63.</p>
            <AddressFields details={details} errors={errors} onChange={onChange} />
            <PhoneField
              id="guardianContact"
              label="Guardian Contact Number"
              required
              className="sm:col-span-2"
              value={details.guardianContact}
              error={errors.guardianContact}
              onChange={(guardianContact) => onChange({ guardianContact })}
            />
          </FormSection>
        </>
      )}
    </div>
  )
}
