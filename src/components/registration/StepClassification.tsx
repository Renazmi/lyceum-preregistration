import { DEPARTMENTS, STUDENT_TYPES, type Department, type StudentType } from '../../types/registration'

type StepClassificationProps = {
  department: Department | ''
  studentType: StudentType | ''
  errors: Record<string, string>
  onDepartment: (department: Department) => void
  onStudentType: (studentType: StudentType) => void
}

type ChoiceProps = {
  name: string
  value: string
  label: string
  description?: string
  checked: boolean
  onSelect: () => void
}

function ChoiceCard({ name, value, label, description, checked, onSelect }: ChoiceProps) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition ${
        checked ? 'border-[#1565C0] bg-[#EFF6FF] shadow-[inset_0_0_0_1px_#1565C0]' : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="mt-0.5 h-4 w-4 shrink-0 accent-[#1565C0]" />
      <span>
        <span className="block text-sm font-semibold text-[#172554]">{label}</span>
        {description && <span className="mt-1 block text-xs leading-5 text-[#64748B]">{description}</span>}
      </span>
    </label>
  )
}

export function StepClassification({ department, studentType, errors, onDepartment, onStudentType }: StepClassificationProps) {
  return (
    <div className="space-y-5">
      <fieldset className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-[#172554]">
          A. Student Department <span className="text-[#C62828]">*</span>
        </legend>
        <p className="mt-1 text-xs text-[#64748B]">Only the two departments currently offered for pre-registration are listed.</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DEPARTMENTS.map((item) => (
            <ChoiceCard
              key={item.value}
              name="department"
              value={item.value}
              label={item.label}
              checked={department === item.value}
              onSelect={() => onDepartment(item.value)}
            />
          ))}
        </div>
        {errors.department && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
            {errors.department}
          </p>
        )}
      </fieldset>

      <fieldset className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-[#172554]">
          B. Student Type <span className="text-[#C62828]">*</span>
        </legend>
        <p className="mt-1 text-xs text-[#64748B]">This selection controls the registration form you will complete.</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STUDENT_TYPES.map((item) => (
            <ChoiceCard
              key={item.value}
              name="studentType"
              value={item.value}
              label={item.label}
              description={item.description}
              checked={studentType === item.value}
              onSelect={() => onStudentType(item.value)}
            />
          ))}
        </div>
        {errors.studentType && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
            {errors.studentType}
          </p>
        )}
      </fieldset>
    </div>
  )
}
