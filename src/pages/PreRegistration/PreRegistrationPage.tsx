import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '../../components/common/Button'
import { ContactModal } from '../../components/common/ContactModal'
import { LogoMark } from '../../components/common/LogoMark'
import { Modal } from '../../components/common/Modal'
import { TermsModal } from '../../components/common/TermsModal'
import { FooterLinks } from '../../components/layout/FooterLinks'
import { InstitutionalStripe } from '../../components/layout/InstitutionalStripe'
import { PrivacyNoticeModal } from '../../components/privacy/PrivacyNoticeModal'
import { ProgressIndicator, REGISTRATION_STEPS } from '../../components/registration/ProgressIndicator'
import { StepClassification } from '../../components/registration/StepClassification'
import { StepNewStudent } from '../../components/registration/StepNewStudent'
import { PhotoUpload } from '../../components/registration/PhotoUpload'
import { StepOldStudent, type RetrievalStatus } from '../../components/registration/StepOldStudent'
import { StepPrivacy } from '../../components/registration/StepPrivacy'
import { StepReview } from '../../components/registration/StepReview'
import { StepSuccess } from '../../components/registration/StepSuccess'
import { retrieveMockAcademicRecord, type AcademicRecord } from '../../data/mockAcademicRecords'
import { retrieveMockStudentRecord, type MockStudentRecord } from '../../data/mockRecords'
import { useToast } from '../../hooks/useToast'
import {
  departmentLabel,
  emptyRegistrationForm,
  fullName,
  studentTypeLabel,
  type PrivacyAcknowledgment,
  type Department,
  type PreRegistrationSubmission,
  type RegistrationDetails,
  type RegistrationForm,
  type StudentType,
} from '../../types/registration'
import { evaluateAcademicRecord } from '../../utils/academicEligibility'
import {
  composeAddress,
  firstErrorKey,
  formatPhone,
  validateNewStudent,
  validateOldStudent,
  type FieldErrors,
} from '../../utils/registrationValidation'

const TOTAL_STEPS = REGISTRATION_STEPS.length
const SUBMIT_DELAY_MS = 1100

function makeReference() {
  const serial = Math.floor(1000 + Math.random() * 9000)
  return `LOC-PRE-2026-${serial}`
}

function maskAddress(details: RegistrationDetails) {
  return composeAddress(details)
}

export function PreRegistrationPage() {
  const { push } = useToast()

  const [step, setStep] = useState(1)
  const [furthestStep, setFurthestStep] = useState(1)
  const [acknowledgment, setAcknowledgment] = useState<PrivacyAcknowledgment>({
    fullName: '',
    signatureDataUrl: '',
  })
  const [form, setForm] = useState<RegistrationForm>(emptyRegistrationForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [photo, setPhoto] = useState<{ file: File | null; previewUrl: string }>({ file: null, previewUrl: '' })
  const photoUrlRef = useRef('')
  const [oldStudentId, setOldStudentId] = useState('')
  const [retrievalStatus, setRetrievalStatus] = useState<RetrievalStatus>('idle')
  const [record, setRecord] = useState<MockStudentRecord | null>(null)
  const [academic, setAcademic] = useState<AcademicRecord | null>(null)
  const [oldStepError, setOldStepError] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [confirmError, setConfirmError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submission, setSubmission] = useState<PreRegistrationSubmission | null>(null)
  const [submittedThisSession, setSubmittedThisSession] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  const closePrivacy = useCallback(() => setPrivacyOpen(false), [])
  const closeTerms = useCallback(() => setTermsOpen(false), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  useEffect(() => {
    document.title = 'Lyceum of Capas – Student Pre-Registration'
  }, [])

  useEffect(
    () => () => {
      if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current)
    },
    [],
  )

  const selectPhoto = (file: File) => {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current)
    const previewUrl = URL.createObjectURL(file)
    photoUrlRef.current = previewUrl
    setPhoto({ file, previewUrl })
  }

  const clearPhoto = () => {
    if (photoUrlRef.current) {
      URL.revokeObjectURL(photoUrlRef.current)
      photoUrlRef.current = ''
    }
    setPhoto({ file: null, previewUrl: '' })
  }

  const scrollToPanel = () => {
    document.getElementById('registration-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const academicEligibility = academic ? evaluateAcademicRecord(academic) : null
  const oldStudentEligible = Boolean(record && academicEligibility?.status === 'ELIGIBLE')

  const goTo = (next: number) => {
    if (form.studentType === 'OLD' && next >= 4 && !oldStudentEligible) {
      setOldStepError(
        'Your academic records must be verified as eligible before you can continue. Enter or re-verify your Student ID Number.',
      )
      scrollToPanel()
      return
    }
    setStep(next)
    setFurthestStep((current) => Math.max(current, next))
    setErrors({})
    scrollToPanel()
  }

  const updateDetails = (patch: Partial<RegistrationDetails>) => {
    setForm((current) => ({ ...current, details: { ...current.details, ...patch } }))
    setErrors((current) => {
      if (!Object.keys(patch).some((key) => key in current)) return current
      const next = { ...current }
      Object.keys(patch).forEach((key) => delete next[key])
      return next
    })
  }

  const acknowledgmentValid =
    acknowledgment.fullName.trim().length > 0 && acknowledgment.signatureDataUrl.length > 0

  const updateAcknowledgment = (patch: Partial<PrivacyAcknowledgment>) => {
    setAcknowledgment((current) => ({ ...current, ...patch }))
    setErrors((current) => {
      if (!('privacy' in current)) return current
      const next = { ...current }
      delete next.privacy
      return next
    })
  }

  const focusFirstError = (nextErrors: FieldErrors) => {
    const key = firstErrorKey(nextErrors)
    if (!key) return
    const element = document.getElementById(key)
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    if (element instanceof HTMLElement) element.focus({ preventScroll: true })
  }

  const retrieveRecord = async () => {
    setOldStepError('')
    const trimmedStudentId = oldStudentId.trim()
    if (!trimmedStudentId) {
      setRetrievalStatus('error')
      setRecord(null)
      setOldStepError('Enter your Student ID before retrieving your information.')
      document.getElementById('oldStudentId')?.focus()
      return
    }
    if (!/^\d{9}$/.test(trimmedStudentId)) {
      setRetrievalStatus('idle')
      setRecord(null)
      setOldStepError('Student ID must be exactly 9 digits (numbers only).')
      document.getElementById('oldStudentId')?.focus()
      return
    }
    setRetrievalStatus('loading')
    setRecord(null)
    setAcademic(null)
    const [found, academicRecord] = await Promise.all([
      retrieveMockStudentRecord(trimmedStudentId),
      retrieveMockAcademicRecord(trimmedStudentId, form.department === 'BPA' ? 'BPA' : 'BECED'),
    ])
    if (!found || !academicRecord) {
      setRetrievalStatus('error')
      return
    }
    const chosenDepartment = form.department || found.department
    setRetrievalStatus('success')
    setAcademic(academicRecord)
    setRecord({ ...found, department: chosenDepartment, program: departmentLabel(chosenDepartment) })
    setForm((current) => ({
      ...current,
      studentType: 'OLD',
      details: { ...found.details },
    }))
    setErrors({})
    const eligibility = evaluateAcademicRecord(academicRecord)
    push(
      eligibility.status === 'ELIGIBLE' ? 'success' : 'error',
      eligibility.status === 'ELIGIBLE'
        ? `Academic records verified for ${found.studentId}. Eligibility: eligible to pre-enroll.`
        : eligibility.status === 'NOT_ELIGIBLE'
          ? `Academic records for ${found.studentId} show ${eligibility.failed} failed subject(s). Pre-enrollment is not allowed.`
          : `Academic records for ${found.studentId} have pending grades. Registrar verification is required.`,
    )
  }

  const handleContinue = () => {
    if (step === 1) {
      const trimmedName = acknowledgment.fullName.trim()
      if (!trimmedName || !acknowledgment.signatureDataUrl) {
        setErrors({
          privacy: !trimmedName
            ? 'Enter your complete full name and sign before continuing.'
            : 'Please sign inside the signature box before continuing.',
        })
        if (!trimmedName) document.getElementById('acknowledgmentName')?.focus()
        return
      }
      if (trimmedName !== acknowledgment.fullName) {
        setAcknowledgment((current) => ({ ...current, fullName: trimmedName }))
      }
      goTo(2)
      return
    }

    if (step === 2) {
      const nextErrors: FieldErrors = {}
      if (!form.department) nextErrors.department = 'Select a student department to continue.'
      if (!form.studentType) nextErrors.studentType = 'Select a student type to continue.'
      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) return
      goTo(3)
      return
    }

    if (step === 3) {
      if (form.studentType === 'OLD') {
        if (retrievalStatus !== 'success' || !record || !academic) {
          setOldStepError('Verify your Student ID Number and academic records before continuing.')
          document.getElementById('oldStudentId')?.focus()
          return
        }
        if (academicEligibility?.status === 'NOT_ELIGIBLE') {
          setOldStepError(
            'Your academic records show failed subjects, so pre-enrollment is not allowed. Please contact the Registrar’s Office.',
          )
          document.getElementById('academic-record')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        if (academicEligibility?.status === 'REGISTRAR_REVIEW') {
          setOldStepError(
            'Your academic records include pending or incomplete grades. The Registrar must resolve them before you can continue.',
          )
          document.getElementById('academic-record')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        const nextErrors = validateOldStudent(form.details)
        if (!photo.file) nextErrors.photo = 'Please upload your formal 1x1 ID picture.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length > 0) {
          focusFirstError(nextErrors)
          return
        }
        goTo(4)
        return
      }

      const nextErrors = validateNewStudent(form.details)
      if (!photo.file) nextErrors.photo = 'Please upload your formal 1x1 ID picture.'
      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) {
        focusFirstError(nextErrors)
        return
      }
      goTo(4)
      return
    }

    if (step === 4) {
      if (!confirmed) {
        setConfirmError('Please confirm that the information above is accurate before submitting.')
        return
      }
      setConfirmError('')
      setConfirmOpen(true)
    }
  }

  const submitRegistration = () => {
    if (submittedThisSession) {
      setConfirmOpen(false)
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      const nextSubmission: PreRegistrationSubmission = {
        reference: makeReference(),
        submittedAt: new Date().toISOString(),
        fullName: fullName(form.details),
        department: form.department as Department,
        studentType: form.studentType as StudentType,
        studentId: form.studentType === 'OLD' ? record?.studentId : undefined,
      }
      setSubmission(nextSubmission)
      setSubmittedThisSession(true)
      setSubmitting(false)
      setConfirmOpen(false)
      goTo(5)
      push('success', `Pre-registration completed. Reference ${nextSubmission.reference}.`)
    }, SUBMIT_DELAY_MS)
  }

  const returnHome = () => {
    setStep(1)
    setFurthestStep(1)
    setAcknowledgment({ fullName: '', signatureDataUrl: '' })
    setForm(emptyRegistrationForm)
    setErrors({})
    setOldStudentId('')
    clearPhoto()
    setRetrievalStatus('idle')
    setRecord(null)
    setAcademic(null)
    setOldStepError('')
    setConfirmed(false)
    setConfirmError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isSuccess = step === TOTAL_STEPS && submission
  const continueLabel =
    step === 3 ? 'Continue to Review' : step === 4 ? 'Confirm Pre-Registration' : 'Continue'
  const continueDisabled =
    step === 1
      ? !acknowledgmentValid
      : step === 3
        ? form.studentType === 'OLD'
          ? !photo.file || !oldStudentEligible
          : !photo.file
        : false
  const currentStepMeta =
    REGISTRATION_STEPS.find((item) => item.id === Math.min(step, TOTAL_STEPS)) ?? REGISTRATION_STEPS[0]
  const continueHint =
    step === 1
      ? acknowledgmentValid
        ? 'Ready to continue.'
        : 'Enter your full name and sign to continue.'
      : step === 2
        ? 'Choose one department and one student type.'
        : step === 3
          ? !photo.file
            ? 'Upload your formal 1x1 ID picture to continue.'
            : form.studentType === 'OLD'
              ? !record || !academic
                ? 'Verify your Student ID Number and academic records to continue.'
                : academicEligibility?.status === 'NOT_ELIGIBLE'
                  ? 'Not eligible: your academic record shows failed subjects.'
                  : academicEligibility?.status === 'REGISTRAR_REVIEW'
                    ? 'Registrar review required: pending or incomplete grades.'
                    : 'Required fields are marked with an asterisk.'
              : 'Required fields are marked with an asterisk.'
          : 'Tick the confirmation box before submitting.'

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <InstitutionalStripe />

      <header className="relative overflow-hidden bg-[#172554] text-white print:hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="pointer-events-none absolute top-[-110px] right-[-40px] h-72 w-72 rounded-full border border-white/20" />
        <div className="pointer-events-none absolute top-[-40px] right-[70px] h-44 w-44 rounded-full border border-[#EF9A9A]/40" />
        <div className="pointer-events-none absolute bottom-[-80px] left-[-40px] h-56 w-56 rounded-full bg-[#1565C0]/20" />

        <div className="relative flex w-full items-center gap-3 px-4 py-4 sm:gap-4 sm:px-8 sm:py-6">
          <span className="rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
            <LogoMark size="md" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#90CAF9] sm:text-[11px] sm:tracking-[0.24em]">LYCEUM OF CAPAS</p>
            <h1 className="mt-0.5 font-display text-[22px] leading-tight text-white sm:text-[30px]">Student Pre-Registration</h1>
            <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">Student Pre-Registration Portal</p>
          </div>
          <div className="ml-auto hidden items-center gap-5 md:flex">
            <div className="text-right">
              <p className="text-[10px] font-semibold tracking-wide text-white/50 uppercase">Academic Year</p>
              <p className="text-sm font-semibold text-white">2026–2027 · First Semester</p>
            </div>
          </div>
        </div>
      </header>

      <main id="registration-panel" className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5 lg:px-8 lg:py-6 print:max-w-none print:p-0">
        <div className="print:hidden">
          <ProgressIndicator currentStep={step} furthestStep={furthestStep} onNavigate={(target) => goTo(target)} />
        </div>

        <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 print:border-0 print:p-0 print:shadow-none">
          {step === 1 && (
            <>
              {errors.privacy && (
                <p role="alert" className="mb-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#B91C1C]">
                  {errors.privacy}
                </p>
              )}
              <StepPrivacy acknowledgment={acknowledgment} onChange={updateAcknowledgment} />
            </>
          )}

          {step === 2 && (
            <>
              <p className="mb-4 max-w-4xl text-sm leading-6 text-[#64748B]">
                Choose the department you are pre-registering for, then tell us whether you are a new or old student.
                Your answer decides the next screen.
              </p>
              <StepClassification
                department={form.department}
                studentType={form.studentType}
                errors={errors}
                onDepartment={(department) => {
                  setForm((current) => ({ ...current, department }))
                  setErrors((current) => {
                    const next = { ...current }
                    delete next.department
                    return next
                  })
                }}
                onStudentType={(studentType) => {
                  if (studentType !== form.studentType) {
                    clearPhoto()
                    setRecord(null)
                    setAcademic(null)
                    setRetrievalStatus('idle')
                    setOldStepError('')
                  }
                  setForm((current) => ({ ...current, studentType }))
                  setErrors((current) => {
                    const next = { ...current }
                    delete next.studentType
                    return next
                  })
                }}
              />
            </>
          )}

          {step === 3 && (
            <>
              <p className="mb-4 max-w-4xl text-sm leading-6 text-[#64748B]">
                {form.studentType === 'OLD'
                  ? 'Enter your Student ID to retrieve your existing record, review it, then update your contact details if needed.'
                  : 'Complete the registration form below. Fields marked with an asterisk are required; the rest are optional.'}
              </p>

              {Object.keys(errors).length > 0 && (
                <p role="alert" className="mb-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#B91C1C]">
                  Please correct the highlighted fields before continuing.
                </p>
              )}

              <PhotoUpload
                studentType={form.studentType === 'OLD' ? 'OLD' : 'NEW'}
                file={photo.file}
                previewUrl={photo.previewUrl}
                error={errors.photo}
                onSelect={(file) => {
                  selectPhoto(file)
                  setErrors((current) => {
                    if (!('photo' in current)) return current
                    const next = { ...current }
                    delete next.photo
                    return next
                  })
                }}
                onRemove={() => {
                  clearPhoto()
                }}
              />

              {form.studentType === 'OLD' ? (
                <>
                  <StepOldStudent
                    studentId={oldStudentId}
                    onStudentId={(value) => {
                      if (value !== oldStudentId) {
                        setRecord(null)
                        setAcademic(null)
                        setRetrievalStatus('idle')
                      }
                      setOldStudentId(value)
                      setOldStepError('')
                    }}
                    status={retrievalStatus}
                    record={record}
                    academic={academic}
                    result={academicEligibility}
                    details={form.details}
                    errors={errors}
                    onChange={updateDetails}
                    onRetrieve={retrieveRecord}
                  />
                  {oldStepError && (
                    <p role="alert" className="mt-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#B91C1C]">
                      {oldStepError}
                    </p>
                  )}
                </>
              ) : (
                <StepNewStudent details={form.details} errors={errors} onChange={updateDetails} />
              )}
            </>
          )}

          {step === 4 && (
            <>
              <p className="mb-4 max-w-4xl text-sm leading-6 text-[#64748B]">
                Check each section against your records. Use Edit Information to correct anything, then confirm before
                submitting.
              </p>
              <StepReview
                form={form}
                record={record}
                onEdit={(target) => goTo(target)}
                confirmed={confirmed}
                onConfirmed={(value) => {
                  setConfirmed(value)
                  if (value) setConfirmError('')
                }}
                confirmError={confirmError}
              />
            </>
          )}

          {isSuccess && submission && (
            <StepSuccess submission={submission} onPrint={() => window.print()} onHome={returnHome} />
          )}
        </section>

        {!isSuccess && (
          <div className="sticky bottom-2 z-20 rounded-xl border border-[#E2E8F0] bg-white/95 px-4 py-3 shadow-[0_10px_30px_rgba(23,37,84,0.12)] backdrop-blur sm:bottom-4 sm:px-5 sm:py-3.5 print:hidden">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="order-2 flex min-w-0 items-center justify-between gap-3 sm:order-1 sm:justify-start sm:gap-4">
                {step > 1 && (
                  <Button variant="outline" onClick={() => goTo(step - 1)} className="shrink-0">
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                )}
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-semibold text-[#172554]">
                    Step {step} of {TOTAL_STEPS} · {currentStepMeta.title}
                  </p>
                  <p className="truncate text-[11px] text-[#64748B]">{continueHint}</p>
                </div>
              </div>

              <Button onClick={handleContinue} disabled={continueDisabled} className="order-1 w-full shrink-0 px-6 sm:order-2 sm:w-auto">
                {continueLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

      </main>

      <footer className="mx-auto w-full max-w-[1240px] px-4 pt-2 pb-6 sm:px-8 print:hidden">
        <FooterLinks
          onPrivacy={() => setPrivacyOpen(true)}
          onTerms={() => setTermsOpen(true)}
          onContact={() => setContactOpen(true)}
        />
      </footer>

      <Modal open={confirmOpen} onClose={() => (submitting ? undefined : setConfirmOpen(false))} title="Confirm Pre-Registration">
        {submittedThisSession && submission ? (
          <div className="space-y-3">
            <p className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-sm leading-6 text-[#92400E]">
              A pre-registration was already completed in this browser session (reference{' '}
              <span className="font-semibold">{submission.reference}</span>). Duplicate submissions are blocked in this
              demonstration.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setConfirmOpen(false)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setConfirmOpen(false)
                  setStep(TOTAL_STEPS)
                }}
              >
                View confirmation
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm leading-6 text-[#334155]">
              You are about to submit your pre-registration for{' '}
              <span className="font-semibold text-[#172554]">{departmentLabel(form.department)}</span> as a{' '}
              <span className="font-semibold text-[#172554]">{studentTypeLabel(form.studentType)}</span>.
            </p>
            <dl className="space-y-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-[#64748B]">Student name</dt>
                <dd className="font-medium text-[#1E293B]">{fullName(form.details) || '—'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#64748B]">Contact number</dt>
                <dd className="font-medium text-[#1E293B]">{formatPhone(form.details.contactNumber) || '—'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#64748B]">Address</dt>
                <dd className="max-w-[360px] text-right font-medium text-[#1E293B]">{maskAddress(form.details) || '—'}</dd>
              </div>
            </dl>
            <p className="text-xs leading-5 text-[#64748B]">
              Demonstration only: this confirmation does not send anything to the school and creates no database record.
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={submitting}>
                Cancel
              </Button>
              <Button onClick={submitRegistration} disabled={submitting} className="min-w-[190px]">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Confirm Pre-Registration
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <PrivacyNoticeModal open={privacyOpen} onClose={closePrivacy} />
      <TermsModal open={termsOpen} onClose={closeTerms} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </div>
  )
}
