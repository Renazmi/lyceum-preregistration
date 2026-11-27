import { CheckCircle2, Printer } from 'lucide-react'
import { departmentLabel, studentTypeLabel, type PreRegistrationSubmission } from '../../types/registration'

type StepSuccessProps = {
  submission: PreRegistrationSubmission
  onPrint: () => void
  onHome: () => void
}

function formatSubmittedAt(value: string) {
  return new Intl.DateTimeFormat('en-PH', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function StepSuccess({ submission, onPrint, onHome }: StepSuccessProps) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white">
      <div className="flex flex-col items-center border-b border-[#F1F5F9] px-4 py-6 text-center sm:px-8 sm:py-8">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#BBF7D0] bg-[#F0FDF4]">
          <CheckCircle2 className="h-9 w-9 text-[#15803D]" />
        </span>
        <h2 className="mt-4 font-display text-[24px] leading-tight text-[#172554] sm:text-[30px]">
          Pre-Registration Completed Successfully!
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#64748B]">
          Your pre-registration details have been recorded in this browser session for demonstration. Keep your
          reference number for your records.
        </p>
      </div>

      <div className="px-4 py-5 sm:px-8 sm:py-6">
        <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-5 py-4">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">Reference Number</p>
          <p className="mt-1 font-display text-xl tracking-wide whitespace-nowrap text-[#172554] sm:text-2xl">
            {submission.reference}
          </p>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            ['Student Name', submission.fullName],
            ['Student Department', departmentLabel(submission.department)],
            ['Student Type', studentTypeLabel(submission.studentType)],
            ['Student ID', submission.studentId ?? 'Not applicable (new student)'],
            ['Date and Time of Submission', formatSubmittedAt(submission.submittedAt)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-[#E2E8F0] px-3.5 py-2.5">
              <dt className="text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">{label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-[#1E293B]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-[13px] leading-5 text-[#92400E]">
          This is a pre-registration confirmation only and does not constitute final enrollment. Your information will
          undergo verification by the school&apos;s authorized personnel.
        </div>
        <p className="mt-3 text-xs leading-5 text-[#64748B]">
          Demonstration notice: this page does not send, save, or submit anything to Lyceum of Capas. No database
          record was created, and closing or reloading this tab discards the details you entered.
        </p>
      </div>

      <div className="flex flex-col-reverse items-stretch gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:px-8 print:hidden">
        <button
          type="button"
          onClick={onHome}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] transition hover:bg-[#F1F5F9] sm:w-auto"
        >
          Return to Homepage
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1565C0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D47A1] sm:w-auto"
        >
          <Printer className="h-4 w-4" />
          Print Confirmation
        </button>
      </div>
    </div>
  )
}
