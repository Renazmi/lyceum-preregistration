import type { Department, RegistrationDetails } from '../types/registration'

/**
 * MOCK DATA ONLY.
 *
 * These are invented demonstration records for the old-student verification step.
 * They live only in the browser bundle. No database, API, or institutional system
 * is contacted, read, or written at any point.
 */
export type MockStudentRecord = {
  studentId: string
  department: Department
  program: string
  yearLevel: string
  details: RegistrationDetails
}

const baseDetails: RegistrationDetails = {
  lrn: '136512180045',
  strand: 'GENERAL ACADEMICS',
  lastName: '',
  firstName: '',
  middleName: '',
  extName: '',
  sex: 'FEMALE',
  civilStatus: 'SINGLE',
  birthday: '2005-06-14',
  placeOfBirth: 'Tarlac City, Tarlac',
  country: 'Philippines',
  province: 'Tarlac',
  city: 'Capas',
  barangay: 'Sto. Domingo',
  street: '12 Mabini Street, Villa Capas Subdivision',
  zip: '2315',
  religion: 'ROMAN CATHOLIC',
  nationality: 'Filipino',
  contactNumber: '9171234567',
  guardianName: 'Teresita M. Santos',
  guardianOccupation: 'Public school teacher',
  guardianSameAsStudent: true,
  guardianAddress: '12 Mabini Street, Villa Capas Subdivision, Sto. Domingo, Capas, Tarlac, Philippines, 2315',
  guardianContact: '9183456789',
  fatherName: 'Ramon L. Santos',
  fatherOccupation: 'Farmer',
  motherName: 'Teresita M. Santos',
  motherOccupation: 'Public school teacher',
}

/** Test IDs run from 201172223 upward ("and so on") within this range. */
export const TEST_STUDENT_ID_START = 201172223
export const TEST_STUDENT_ID_END = 201172999

export const DEMO_OLD_STUDENT_IDS = ['201172223', '201172224', '201172225']

const names: [firstName: string, middleName: string, lastName: string][] = [
  ['Maria Clara', 'Mendoza', 'Santos'],
  ['Andres', 'Bautista', 'Reyes'],
  ['Jose Miguel', 'Ramos', 'Dizon'],
  ['Ana Sofia', 'Lopez', 'Garcia'],
  ['Mark Anthony', 'Villanueva', 'Cruz'],
  ['Kristine Joy', 'Dela Cruz', 'Mendoza'],
]

const programs: Record<Department, string> = {
  BECED: 'Bachelor of Early Childhood Education (BECED)',
  BPA: 'Bachelor of Public Administration (BPA)',
}

const yearLevels = ['First Year', 'Second Year', 'Third Year', 'Fourth Year']

/** Year level assigned to a demonstration Student ID; shared with the academic record builder. */
export function mockYearLevel(studentId: string) {
  const index = Number(studentId.trim()) - TEST_STUDENT_ID_START
  if (!Number.isFinite(index) || index < 0) return yearLevels[0]
  return yearLevels[index % yearLevels.length]
}

export function isTestStudentId(studentId: string) {
  const trimmed = studentId.trim()
  if (!/^\d{9}$/.test(trimmed)) return false
  const value = Number(trimmed)
  return value >= TEST_STUDENT_ID_START && value <= TEST_STUDENT_ID_END
}

function buildRecord(studentId: string): MockStudentRecord {
  const index = Number(studentId) - TEST_STUDENT_ID_START
  const [firstName, middleName, lastName] = names[index % names.length]
  const department: Department = index % 2 === 0 ? 'BECED' : 'BPA'
  const contactNumber = `9${170000000 + index}`
  const guardianContact = `9${181000000 + index}`

  return {
    studentId,
    department,
    program: programs[department],
    yearLevel: mockYearLevel(studentId),
    details: {
      ...baseDetails,
      firstName,
      middleName,
      lastName,
      contactNumber,
      guardianContact,
      guardianName: `Teresita M. ${lastName}`,
      fatherName: `Ramon L. ${lastName}`,
      motherName: `Teresita M. ${lastName}`,
      guardianAddress: `12 Mabini Street, Villa Capas Subdivision, Sto. Domingo, Capas, Tarlac, Philippines, 2315`,
    },
  }
}

/** Simulated lookup. No network request and no real student data are involved. */
export function retrieveMockStudentRecord(studentId: string): Promise<MockStudentRecord | null> {
  const trimmed = studentId.trim()
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(isTestStudentId(trimmed) ? buildRecord(trimmed) : null)
    }, 900)
  })
}
