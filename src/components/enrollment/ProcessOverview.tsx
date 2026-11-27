import { Files, GraduationCap, Send, UserRound } from 'lucide-react'

const steps = [
  {
    title: 'Verify Student Information',
    text: 'Review your personal and academic details.',
    icon: UserRound,
  },
  {
    title: 'Review Enrollment Requirements',
    text: 'Check the documents needed for enrollment.',
    icon: Files,
  },
  {
    title: 'Select Academic Information',
    text: 'Confirm your academic year, semester, and program.',
    icon: GraduationCap,
  },
  {
    title: 'Submit Pre-Enrollment',
    text: 'Review your information and submit your application.',
    icon: Send,
  },
]

type ProcessOverviewProps = {
  started: boolean
}

export function ProcessOverview({ started }: ProcessOverviewProps) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[26px] text-[#172554]">Ready to Start Your Pre-Enrollment?</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#64748B]">
            Complete the required steps to submit your pre-enrollment application. Make sure your personal information
            is accurate and your required documents are ready.
          </p>
        </div>
      </div>
      <ol className="mt-6 grid grid-cols-4 gap-4">
        {steps.map((step, index) => {
          const active = started && index === 0
          return (
            <li key={step.title} className="relative rounded-xl border border-[#E2E8F0] bg-white px-4 pt-4 pb-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold ${
                    active
                      ? 'border-[#1565C0] bg-[#1565C0] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#1565C0]'
                  }`}
                >
                  {index + 1}
                </span>
                <step.icon className={`h-4 w-4 ${active ? 'text-[#C62828]' : 'text-[#94A3B8]'}`} />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-[#172554]">{step.title}</h3>
              <p className="mt-1 text-[13px] leading-5 text-[#64748B]">{step.text}</p>
              {active && <p className="mt-2 text-xs font-semibold text-[#1565C0]">In progress on this screen</p>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
