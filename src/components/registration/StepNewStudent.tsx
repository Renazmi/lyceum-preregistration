import {
  CIVIL_STATUS_OPTIONS,
  EXTENSION_NAMES,
  RELIGIONS,
  SEX_OPTIONS,
  STRANDS,
  type RegistrationDetails,
} from '../../types/registration'
import { composeAddress, type FieldErrors } from '../../utils/registrationValidation'
import { AddressFields } from './AddressFields'
import { FormSection, PhoneField, SelectField, TextField } from './FormControls'

type StepNewStudentProps = {
  details: RegistrationDetails
  errors: FieldErrors
  onChange: (patch: Partial<RegistrationDetails>) => void
}

export function StepNewStudent({ details, errors, onChange }: StepNewStudentProps) {
  return (
    <div className="space-y-4">
      <FormSection index={1} title="Student Information" description="Identifiers used to match your record with the school's records.">
        <TextField
          id="lrn"
          label="LRN"
          inputMode="numeric"
          maxLength={12}
          value={details.lrn}
          error={errors.lrn}
          hint="Learner Reference Number — exactly 12 digits. Optional here."
          onChange={(event) => onChange({ lrn: event.target.value.replace(/\D/g, '').slice(0, 12) })}
          placeholder="136512180045"
        />
        <SelectField
          id="strand"
          label="Strand Description"
          className="sm:col-span-2"
          options={STRANDS}
          value={details.strand}
          error={errors.strand}
          onChange={(event) => onChange({ strand: event.target.value })}
        />
      </FormSection>

      <FormSection index={2} title="Personal Information" description="Your name and personal details as they appear on official records.">
        <TextField
          id="lastName"
          label="Last Name"
          required
          value={details.lastName}
          error={errors.lastName}
          onChange={(event) => onChange({ lastName: event.target.value })}
          autoComplete="family-name"
        />
        <TextField
          id="firstName"
          label="First Name"
          required
          value={details.firstName}
          error={errors.firstName}
          onChange={(event) => onChange({ firstName: event.target.value })}
          autoComplete="given-name"
        />
        <TextField
          id="middleName"
          label="Middle Name"
          value={details.middleName}
          error={errors.middleName}
          onChange={(event) => onChange({ middleName: event.target.value })}
          autoComplete="additional-name"
        />
        <SelectField
          id="extName"
          label="Extension Name"
          options={EXTENSION_NAMES}
          placeholder="None"
          value={details.extName}
          error={errors.extName}
          onChange={(event) => onChange({ extName: event.target.value })}
        />
        <SelectField
          id="sex"
          label="Sex"
          options={SEX_OPTIONS}
          value={details.sex}
          error={errors.sex}
          onChange={(event) => onChange({ sex: event.target.value })}
        />
        <SelectField
          id="civilStatus"
          label="Civil Status"
          options={CIVIL_STATUS_OPTIONS}
          value={details.civilStatus}
          error={errors.civilStatus}
          onChange={(event) => onChange({ civilStatus: event.target.value })}
        />
        <TextField
          id="birthday"
          label="Birthday"
          required
          type="date"
          max={new Date().toISOString().slice(0, 10)}
          value={details.birthday}
          error={errors.birthday}
          onChange={(event) => onChange({ birthday: event.target.value })}
        />
        <TextField
          id="placeOfBirth"
          label="Place of Birth"
          required
          className="sm:col-span-2"
          value={details.placeOfBirth}
          error={errors.placeOfBirth}
          onChange={(event) => onChange({ placeOfBirth: event.target.value })}
          placeholder="City or municipality, province"
        />
      </FormSection>

      <FormSection index={3} title="Address Information" description="Select your province, then the city or municipality, then the barangay.">
        <AddressFields details={details} errors={errors} onChange={onChange} />
      </FormSection>

      <FormSection index={4} title="Religion" description="Optional. Used for institutional records only.">
        <SelectField
          id="religion"
          label="Religion"
          options={RELIGIONS}
          value={details.religion}
          error={errors.religion}
          onChange={(event) => onChange({ religion: event.target.value })}
        />
        <p className="sm:col-span-2 self-end text-xs leading-5 text-[#64748B]">
          Choose OTHERS if your religion is not in the list. This field is not required for pre-registration.
        </p>
      </FormSection>

      <FormSection index={5} title="Contact Information" description="How the Registrar's Office can reach you about your pre-registration.">
        <TextField
          id="nationality"
          label="Nationality"
          required
          value={details.nationality}
          error={errors.nationality}
          onChange={(event) => onChange({ nationality: event.target.value })}
          placeholder="Filipino"
        />
        <PhoneField
          id="contactNumber"
          label="Contact Number"
          required
          className="sm:col-span-2"
          value={details.contactNumber}
          error={errors.contactNumber}
          onChange={(contactNumber) => onChange({ contactNumber })}
        />
      </FormSection>

      <FormSection index={6} title="Guardian Information" description="Who should the school contact in case of an emergency?">
        <TextField
          id="guardianName"
          label="Name of Guardian"
          required
          className="sm:col-span-2"
          value={details.guardianName}
          error={errors.guardianName}
          onChange={(event) => onChange({ guardianName: event.target.value })}
        />
        <TextField
          id="guardianOccupation"
          label="Occupation of Guardian"
          value={details.guardianOccupation}
          error={errors.guardianOccupation}
          onChange={(event) => onChange({ guardianOccupation: event.target.value })}
        />
        <label className="sm:col-span-2 lg:col-span-3 flex cursor-pointer items-start gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#334155]">
          <input
            type="checkbox"
            checked={details.guardianSameAsStudent}
            onChange={(event) =>
              onChange({
                guardianSameAsStudent: event.target.checked,
                guardianAddress: event.target.checked ? composeAddress(details) : details.guardianAddress,
              })
            }
            className="mt-0.5 h-4 w-4 accent-[#1565C0]"
          />
          <span>Same as Student Address</span>
        </label>
        {details.guardianSameAsStudent ? (
          <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5">
            <p className="text-[11px] font-semibold tracking-wide text-[#64748B] uppercase">Guardian Address (auto-filled)</p>
            <p className="mt-1 text-sm text-[#1E293B]">{composeAddress(details) || '— complete your address above —'}</p>
          </div>
        ) : (
          <TextField
            id="guardianAddress"
            label="Guardian Address Details"
            required
            className="sm:col-span-2 lg:col-span-3"
            value={details.guardianAddress}
            error={errors.guardianAddress}
            onChange={(event) => onChange({ guardianAddress: event.target.value })}
            placeholder="House no., street, barangay, city or municipality, province"
          />
        )}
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

      <FormSection index={7} title="Parents' Information" description="Optional. Parent details help the Registrar verify your records.">
        <TextField
          id="fatherName"
          label="Name of Father"
          value={details.fatherName}
          error={errors.fatherName}
          onChange={(event) => onChange({ fatherName: event.target.value })}
        />
        <TextField
          id="fatherOccupation"
          label="Occupation of Father"
          className="sm:col-span-2"
          value={details.fatherOccupation}
          error={errors.fatherOccupation}
          onChange={(event) => onChange({ fatherOccupation: event.target.value })}
        />
        <TextField
          id="motherName"
          label="Name of Mother"
          value={details.motherName}
          error={errors.motherName}
          onChange={(event) => onChange({ motherName: event.target.value })}
        />
        <TextField
          id="motherOccupation"
          label="Occupation of Mother"
          className="sm:col-span-2"
          value={details.motherOccupation}
          error={errors.motherOccupation}
          onChange={(event) => onChange({ motherOccupation: event.target.value })}
        />
      </FormSection>
    </div>
  )
}
