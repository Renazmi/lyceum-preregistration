import { Check } from 'lucide-react'

export const REGISTRATION_STEPS = [
  { id: 1, title: 'Data Privacy Notice' },
  { id: 2, title: 'Department & Student Type' },
  { id: 3, title: 'Student Registration' },
  { id: 4, title: 'Review & Confirmation' },
  { id: 5, title: 'Pre-Registration Success' },
] as const

type ProgressIndicatorProps = {
  currentStep: number
  furthestStep: number
  onNavigate: (step: number) => void
}

export function ProgressIndicator({ currentStep, furthestStep, onNavigate }: ProgressIndicatorProps) {
  const percent = Math.round((currentStep / REGISTRATION_STEPS.length) * 100)
  const active = REGISTRATION_STEPS.find((step) => step.id === currentStep) ?? REGISTRATION_STEPS[0]

  return (
    <section
      aria-label="Registration progress"
      className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1565C0] uppercase">
            Step {currentStep} of {REGISTRATION_STEPS.length}
          </p>
          <h2 className="mt-1 font-display text-[22px] leading-tight text-[#172554] sm:text-[26px]">{active.title}</h2>
        </div>
        <div className="text-right">
          <p className="font-display text-xl leading-none text-[#172554] sm:text-2xl">{percent}%</p>
          <p className="text-[11px] text-[#64748B]">complete</p>
        </div>
      </div>

      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent}% complete`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1565C0] to-[#172554] transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-3 flex gap-1 md:hidden" aria-hidden>
        {REGISTRATION_STEPS.map((step) => (
          <span
            key={step.id}
            className={`h-1.5 flex-1 rounded-full ${
              step.id < currentStep || currentStep === REGISTRATION_STEPS.length
                ? 'bg-[#1565C0]'
                : step.id === currentStep
                  ? 'bg-[#172554]'
                  : 'bg-[#E2E8F0]'
            }`}
          />
        ))}
      </div>

      <ol className="mt-4 hidden grid-cols-5 gap-2 md:grid">
        {REGISTRATION_STEPS.map((step) => {
          const completed = step.id < currentStep || currentStep === REGISTRATION_STEPS.length
          const isActive = step.id === currentStep
          const reachable = step.id < currentStep && step.id <= furthestStep && currentStep !== REGISTRATION_STEPS.length

          const content = (
            <>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition ${
                  isActive
                    ? 'border-white/40 bg-white text-[#172554]'
                    : completed
                      ? 'border-[#1565C0] bg-[#1565C0] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#94A3B8]'
                }`}
              >
                {completed && !isActive ? <Check className="h-3.5 w-3.5" /> : step.id}
              </span>
              <span
                className={`min-w-0 text-[11px] leading-4 ${
                  isActive
                    ? 'font-semibold text-white'
                    : completed
                      ? 'font-medium text-[#1565C0]'
                      : 'text-[#94A3B8]'
                }`}
              >
                {step.title}
              </span>
            </>
          )

          return (
            <li key={step.id} className="min-w-0">
              {reachable ? (
                <button
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  className="flex w-full items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white p-2 text-left transition hover:border-[#1565C0] hover:bg-[#EFF6FF]"
                  title={`Go back to ${step.title}`}
                >
                  {content}
                </button>
              ) : (
                <div
                  className={`flex items-center gap-2 rounded-lg border p-2 ${
                    isActive ? 'border-[#172554] bg-[#172554]' : 'border-[#E2E8F0] bg-white'
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {content}
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {currentStep > 1 && currentStep < REGISTRATION_STEPS.length && (
        <p className="mt-3 hidden text-[11px] text-[#64748B] md:block">
          Completed steps are clickable if you need to change something earlier.
        </p>
      )}
    </section>
  )
}
