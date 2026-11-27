import type { RegistrationDetails } from '../types/registration'

export type FieldErrors = Record<string, string>

export function composeAddress(details: RegistrationDetails) {
  return [details.street, details.barangay, details.city, details.province, details.country, details.zip]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(', ')
}

export function normalizePhone(value: string) {
  return value.replace(/\D/g, '').replace(/^63/, '').slice(0, 10)
}

export function formatPhone(value: string) {
  return value ? `+63 ${value}` : ''
}

function isValidPhone(value: string) {
  return /^9\d{9}$/.test(value)
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return false
  if (date.getTime() > Date.now()) return false
  return date.getFullYear() >= 1900
}

export function validateNewStudent(details: RegistrationDetails): FieldErrors {
  const errors: FieldErrors = {}

  if (!details.lastName.trim()) errors.lastName = 'Last name is required.'
  if (!details.firstName.trim()) errors.firstName = 'First name is required.'
  if (!details.birthday) errors.birthday = 'Birthday is required.'
  else if (!isValidDate(details.birthday)) errors.birthday = 'Enter a valid birthday that is not in the future.'
  if (!details.placeOfBirth.trim()) errors.placeOfBirth = 'Place of birth is required.'
  if (!details.country.trim()) errors.country = 'Country is required.'
  if (!details.province) errors.province = 'Province or NCR district is required.'
  if (!details.city) errors.city = 'City or municipality is required.'
  if (!details.barangay) errors.barangay = 'Barangay is required.'
  if (!details.nationality.trim()) errors.nationality = 'Nationality is required.'

  if (!details.contactNumber) errors.contactNumber = 'Contact number is required.'
  else if (!isValidPhone(details.contactNumber))
    errors.contactNumber = 'Use a valid 10-digit Philippine mobile number, e.g. +63 917 123 4567.'

  if (!details.guardianName.trim()) errors.guardianName = 'Guardian name is required.'
  if (!details.guardianContact) errors.guardianContact = 'Guardian contact number is required.'
  else if (!isValidPhone(details.guardianContact))
    errors.guardianContact = 'Use a valid 10-digit Philippine mobile number, e.g. +63 918 345 6789.'
  if (!details.guardianAddress.trim()) errors.guardianAddress = 'Guardian address is required.'

  if (details.lrn && !/^\d{12}$/.test(details.lrn))
    errors.lrn = 'LRN must be exactly 12 digits, or leave it blank.'
  if (details.zip && !/^\d{4}$/.test(details.zip)) errors.zip = 'ZIP code must be 4 digits.'

  return errors
}

/** Old students may only correct contact details and their address on this screen. */
export function validateOldStudent(details: RegistrationDetails): FieldErrors {
  const errors: FieldErrors = {}
  if (!details.contactNumber) errors.contactNumber = 'Contact number is required.'
  else if (!isValidPhone(details.contactNumber))
    errors.contactNumber = 'Use a valid 10-digit Philippine mobile number, e.g. +63 917 123 4567.'
  if (!details.guardianContact) errors.guardianContact = 'Guardian contact number is required.'
  else if (!isValidPhone(details.guardianContact))
    errors.guardianContact = 'Use a valid 10-digit Philippine mobile number, e.g. +63 918 345 6789.'
  if (!details.country.trim()) errors.country = 'Country is required.'
  if (!details.province) errors.province = 'Province is required.'
  if (!details.city) errors.city = 'City or municipality is required.'
  if (!details.barangay) errors.barangay = 'Barangay is required.'
  return errors
}

export function firstErrorKey(errors: FieldErrors) {
  return Object.keys(errors)[0]
}
