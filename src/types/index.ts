export type Student = {
  fullName: string
  studentId: string
  program: string
  yearLevel: string
  academicYear: string
  semester: string
  institution: string
  initials: string
}

export type EnrollmentNotice = {
  id: string
  title: string
  detail: string
}

export type PortalNotification = {
  id: string
  title: string
  body: string
  time: string
}

export type ToastTone = 'success' | 'error' | 'info'
