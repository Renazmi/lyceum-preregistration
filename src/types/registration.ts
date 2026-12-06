export const DEPARTMENTS = [
  { value: 'BECED', label: 'Bachelor of Early Childhood Education (BECED)' },
  { value: 'BPA', label: 'Bachelor of Public Administration (BPA)' },
] as const

export type Department = (typeof DEPARTMENTS)[number]['value']

export const STUDENT_TYPES = [
  {
    value: 'NEW',
    label: 'NEW STUDENT',
    description: 'A first-time student, transferee, or returnee who has no active student record in this institution.',
  },
  {
    value: 'OLD',
    label: 'OLD STUDENT',
    description: 'A currently enrolled student who already has a student ID and an existing record.',
  },
] as const

export type StudentType = (typeof STUDENT_TYPES)[number]['value']

export const STRANDS = [
  'ACCOUNTANCY, BUSINESS AND MANAGEMENT',
  'HUMANITIES AND SOCIAL SCIENCES',
  'GENERAL ACADEMICS',
  'TECHNICAL VOCATIONAL',
  'SCIENCE, TECHNOLOGY, ENGINEERING AND MATHEMATICS',
  'AGRI-FISHERY ARTS',
  'HOME ECONOMICS',
  'INFORMATION AND COMMUNICATIONS TECHNOLOGY',
  'INDUSTRIAL ARTS',
  'MEDICINE PATHWAY',
  'ENGINEERING PATHWAY',
  'ARTS, SOCIAL SCIENCES, AND HUMANITIES PATHWAY',
  'BUSINESS AND ENTREPRENEURSHIP PATHWAY',
  'ICT SUPPORT AND COMPUTER PROGRAMMING TECHNOLOGIES PATHWAY',
  'N/A',
] as const

export const RELIGIONS = [
  'AGLIPAYAN',
  'BIBLE BAPTIST',
  'CHURCH BORN AGAIN CHRISTIAN',
  'CHURCH OF CHRIST',
  'CONVENTION OF THE PHILIPPINE BAPTIST',
  'EVANGELICALS (PCEC)',
  'IGLESIA NI CRISTO (INC)',
  'IGLESIA SA DIOS ESPIRITU SANTO INC.',
  'ISLAM',
  "JEHOVAH'S WITNESSES",
  'JESUS IS LORD CHURCH WORLDWIDE',
  'OTHERS',
  'PROTESTANT (NCCP)',
  'ROMAN CATHOLIC',
  'SEVENTH-DAY ADVENTIST',
  'THE CHURCH OF JESUS CHRIST OF LATTER-DAY SAINTS',
  'THE UNITED METHODIST CHURCH (METHODIST)',
  'UNION ESPIRITISTA CRISTIANA DE FILIPINAS, INC. (UECFI)',
  'UNITED CHURCH OF CHRIST IN THE PHILIPPINES',
  'UNITED PENTECOSTAL CHURCH INC.',
] as const

export const SEX_OPTIONS = ['MALE', 'FEMALE'] as const

export const CIVIL_STATUS_OPTIONS = ['SINGLE', 'MARRIED', 'DIVORCED', 'SEPARATED', 'WIDOWED'] as const

export const EXTENSION_NAMES = ['JR', 'SR', 'I', 'II', 'III', 'IV', 'V'] as const

export type RegistrationDetails = {
  lrn: string
  strand: string
  lastName: string
  firstName: string
  middleName: string
  extName: string
  sex: string
  civilStatus: string
  birthday: string
  placeOfBirth: string
  country: string
  province: string
  city: string
  barangay: string
  street: string
  zip: string
  religion: string
  nationality: string
  contactNumber: string
  guardianName: string
  guardianOccupation: string
  guardianSameAsStudent: boolean
  guardianAddress: string
  guardianContact: string
  fatherName: string
  fatherOccupation: string
  motherName: string
  motherOccupation: string
}

/** Data privacy acknowledgment captured on step 1. Kept in memory only. */
export type PrivacyAcknowledgment = {
  fullName: string
  /** PNG data URL exported from the signature canvas; empty until the student signs. */
  signatureDataUrl: string
}

export type RegistrationForm = {
  department: Department | ''
  studentType: StudentType | ''
  details: RegistrationDetails
}

export type PreRegistrationSubmission = {
  reference: string
  submittedAt: string
  fullName: string
  department: Department
  studentType: StudentType
  studentId?: string
}

export const emptyDetails: RegistrationDetails = {
  lrn: '',
  strand: '',
  lastName: '',
  firstName: '',
  middleName: '',
  extName: '',
  sex: '',
  civilStatus: '',
  birthday: '',
  placeOfBirth: '',
  country: 'Philippines',
  province: '',
  city: '',
  barangay: '',
  street: '',
  zip: '',
  religion: '',
  nationality: '',
  contactNumber: '',
  guardianName: '',
  guardianOccupation: '',
  guardianSameAsStudent: false,
  guardianAddress: '',
  guardianContact: '',
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
}

export const emptyRegistrationForm: RegistrationForm = {
  department: '',
  studentType: '',
  details: emptyDetails,
}

export function fullName(details: RegistrationDetails) {
  const parts = [details.firstName, details.middleName, details.lastName, details.extName]
    .map((part) => part.trim())
    .filter(Boolean)
  return parts.join(' ')
}

export function departmentLabel(department: Department | '') {
  return DEPARTMENTS.find((item) => item.value === department)?.label ?? '—'
}

export function studentTypeLabel(studentType: StudentType | '') {
  return studentType === 'NEW' ? 'NEW STUDENT' : studentType === 'OLD' ? 'OLD STUDENT' : '—'
}
