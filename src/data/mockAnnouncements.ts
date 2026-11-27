import type { EnrollmentNotice, PortalNotification } from '../types'

export const enrollmentNotices: EnrollmentNotice[] = [
  {
    id: 'open',
    title: 'Pre-enrollment is now open',
    detail: 'Pre-enrollment for Academic Year 2026–2027, First Semester, is now open.',
  },
  {
    id: 'accuracy',
    title: 'Check your information',
    detail: 'Ensure all required student information is accurate before you begin.',
  },
  {
    id: 'documents',
    title: 'Prepare your documents',
    detail: 'Prepare the necessary enrollment documents so they are ready for review.',
  },
  {
    id: 'deadlines',
    title: 'Watch official deadlines',
    detail: 'Monitor official announcements for enrollment deadlines and schedule changes.',
  },
]

export const initialNotifications: PortalNotification[] = [
  {
    id: 'n1',
    title: 'Pre-enrollment is now open',
    body: 'Academic Year 2026–2027, First Semester is open for student pre-enrollment.',
    time: 'Today, 8:00 AM',
  },
  {
    id: 'n2',
    title: 'Prepare your requirements',
    body: 'Have your enrollment documents ready before you start your application.',
    time: 'Yesterday',
  },
  {
    id: 'n3',
    title: 'Deadline reminder',
    body: 'Enrollment deadlines will be posted through official institutional announcements.',
    time: 'Nov 24, 2026',
  },
]
