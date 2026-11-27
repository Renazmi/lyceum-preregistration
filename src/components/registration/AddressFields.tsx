import { barangaysFor, citiesFor, provinces } from '../../data/philippines'
import type { RegistrationDetails } from '../../types/registration'
import { SelectField, TextField } from './FormControls'

type AddressFieldsProps = {
  details: RegistrationDetails
  errors: Record<string, string>
  onChange: (patch: Partial<RegistrationDetails>) => void
  idPrefix?: string
}

const provinceNames = provinces.map((province) => province.name)

export function AddressFields({ details, errors, onChange, idPrefix = 'student' }: AddressFieldsProps) {
  const cities = details.province ? citiesFor(details.province).map((city) => city.name) : []
  const barangays = details.province && details.city ? barangaysFor(details.province, details.city) : []

  return (
    <>
      <TextField
        id={`${idPrefix}-country`}
        label="Country"
        required
        value={details.country}
        error={errors.country}
        onChange={(event) => onChange({ country: event.target.value })}
        placeholder="Philippines"
      />
      <SelectField
        id={`${idPrefix}-province`}
        label="Province / NCR District"
        required
        value={details.province}
        error={errors.province}
        options={provinceNames}
        placeholder={details.country.trim() && details.country.trim() !== 'Philippines' ? 'Select a province' : 'Select a province or NCR district'}
        onChange={(event) => onChange({ province: event.target.value, city: '', barangay: '' })}
      />
      <SelectField
        id={`${idPrefix}-city`}
        label="City or Municipality"
        required
        value={details.city}
        error={errors.city}
        options={cities}
        disabled={!details.province}
        placeholder={details.province ? 'Select a city or municipality' : 'Select a province first'}
        onChange={(event) => onChange({ city: event.target.value, barangay: '' })}
      />
      <SelectField
        id={`${idPrefix}-barangay`}
        label="Barangay"
        required
        value={details.barangay}
        error={errors.barangay}
        options={barangays}
        disabled={!details.city}
        placeholder={details.city ? 'Select a barangay' : 'Select a city or municipality first'}
        onChange={(event) => onChange({ barangay: event.target.value })}
      />
      <TextField
        id={`${idPrefix}-street`}
        label="House Number and Street / Subdivision"
        className="sm:col-span-2"
        value={details.street}
        error={errors.street}
        onChange={(event) => onChange({ street: event.target.value })}
        placeholder="House no., street, subdivision"
      />
      <TextField
        id={`${idPrefix}-zip`}
        label="ZIP Code"
        value={details.zip}
        error={errors.zip}
        maxLength={4}
        onChange={(event) => onChange({ zip: event.target.value.replace(/\D/g, '').slice(0, 4) })}
        placeholder="2315"
      />
    </>
  )
}
