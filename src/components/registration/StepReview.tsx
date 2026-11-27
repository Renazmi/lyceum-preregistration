import { PencilLine } from 'lucide-react'
import type { MockStudentRecord } from '../../data/mockRecords'
import {
  departmentLabel,
  studentTypeLabel,
  type RegistrationForm,
} from '../../types/registration'
import { composeAddress, formatPhone } from '../../utils/registrationValidation'

type StepReviewProps = {
  form: RegistrationForm
  record: MockStudentRecord | null
  onEdit: (step: number) => void
  confirmed: boolean
  onConfirmed: (value: boolean) => void
  confirmError?: string
}

type ReviewRow = [label: string, value: string]

function ReviewCard({
  title,
  rows,
  onEdit,
  note,
}: {
  title: string
  rows: ReviewRow[]
  onEdit?: () => void
  note?: string
}) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] px-4 py-3 sm:px-5">
        <h3 className="text-sm font-semibold text-[#172554]">{title}</h3>
        {onEdit ? (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#1565C0] transition hover:bg-[#EFF6FF]"
          >
            <PencilLine className="h-3.5 w-3.5" />
            Edit Information
          </button>
        ) : (
          <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#64748B]">
            {note ?? 'From retrieved record'}
          </span>
        )}
      </div>
      <dl className="grid grid-cols-1 gap-x-5 gap-y-3 px-4 py-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-3">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">{label}</dt>
            <dd className="mt-0.5 text-sm break-words text-[#1E293B]">{value || '—'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function StepReview({ form, record, onEdit, confirmed, onConfirmed, confirmError }: StepReviewProps) {
  const details = form.details
  const isOld = form.studentType === 'OLD'

  const personalRows: ReviewRow[] = isOld
    ? [
        ['Student ID', record?.studentId ?? ''],
        ['Last Name', details.lastName],
        ['First Name', details.firstName],
        ['Middle Name', details.middleName],
        ['Extension Name', details.extName],
        ['Sex', details.sex],
        ['Civil Status', details.civilStatus],
        ['Birthday', details.birthday],
        ['Place of Birth', details.placeOfBirth],
        ['Program on Record', record?.program ?? ''],
        ['Year Level', record?.yearLevel ?? ''],
      ]
    : [
        ['LRN', details.lrn],
        ['Strand Description', details.strand],
        ['Last Name', details.lastName],
        ['First Name', details.firstName],
        ['Middle Name', details.middleName],
        ['Extension Name', details.extName],
        ['Sex', details.sex],
        ['Civil Status', details.civilStatus],
        ['Birthday', details.birthday],
        ['Place of Birth', details.placeOfBirth],
      ]

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-[13px] leading-5 text-[#1E3A8A]">
        {isOld
          ? 'Review your retrieved record together with the corrections you entered. Personal details from the mock record cannot be edited here.'
          : 'Review every section below. Use “Edit Information” to correct a section before you confirm.'}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ReviewCard
          title="Student Department"
          rows={[['Department', departmentLabel(form.department)]]}
          onEdit={() => onEdit(2)}
        />
        <ReviewCard
          title="Student Type"
          rows={[['Student Type', studentTypeLabel(form.studentType)]]}
          onEdit={() => onEdit(2)}
        />
      </div>

      <ReviewCard
        title="Personal Information"
        rows={personalRows}
        onEdit={isOld ? undefined : () => onEdit(3)}
      />

      <ReviewCard
        title="Address Information"
        rows={[
          ['Country', details.country],
          ['Province / NCR District', details.province],
          ['City or Municipality', details.city],
          ['Barangay', details.barangay],
          ['House Number and Street', details.street],
          ['ZIP Code', details.zip],
          ['Complete Address', composeAddress(details)],
        ]}
        onEdit={() => onEdit(3)}
      />

      <ReviewCard
        title="Contact Information"
        rows={[
          ['Nationality', details.nationality],
          ['Contact Number', formatPhone(details.contactNumber)],
        ]}
        onEdit={() => onEdit(3)}
      />

      <ReviewCard
        title="Guardian Information"
        rows={[
          ['Name of Guardian', details.guardianName],
          ['Occupation', details.guardianOccupation],
          ['Guardian Address', details.guardianAddress],
          ['Guardian Contact Number', formatPhone(details.guardianContact)],
        ]}
        onEdit={isOld ? () => onEdit(3) : () => onEdit(3)}
        note={isOld ? 'Contact number editable' : undefined}
      />

      <ReviewCard
        title="Parents' Information"
        rows={[
          ['Name of Father', details.fatherName],
          ['Occupation of Father', details.fatherOccupation],
          ['Name of Mother', details.motherName],
          ['Occupation of Mother', details.motherOccupation],
        ]}
        onEdit={isOld ? undefined : () => onEdit(3)}
      />

      <div className={`rounded-xl border px-4 py-4 sm:px-5 ${confirmError ? 'border-[#FECACA] bg-[#FEF2F2]' : 'border-[#E2E8F0] bg-white'}`}>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#1E293B]">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => onConfirmed(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#1565C0]"
          />
          <span>
            I confirm that the information displayed above is accurate, complete, and belongs to me, and that I
            understand this pre-registration is subject to verification by the school&apos;s authorized personnel.
            <span className="ml-1 font-semibold text-[#C62828]">*</span>
          </span>
        </label>
        {confirmError && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
            {confirmError}
          </p>
        )}
      </div>
    </div>
  )
}
