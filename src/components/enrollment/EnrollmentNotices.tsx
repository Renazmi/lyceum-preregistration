import { BadgeCheck, CalendarClock, FolderOpen, Megaphone } from 'lucide-react'
import { enrollmentNotices } from '../../data/mockAnnouncements'

const icons = [CalendarClock, BadgeCheck, FolderOpen, Megaphone]

export function EnrollmentNotices() {
  return (
    <section>
      <h2 className="font-display text-[26px] text-[#172554]">Important Enrollment Information</h2>
      <p className="mt-1 text-sm text-[#64748B]">Official reminders for Academic Year 2026–2027, First Semester.</p>
      <div className="mt-4 grid grid-cols-4 gap-4">
        {enrollmentNotices.map((notice, index) => {
          const Icon = icons[index] ?? Megaphone
          return (
            <article
              key={notice.id}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E3F2FD] text-[#1565C0]">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-[#172554]">{notice.title}</h3>
              <p className="mt-1 text-[13px] leading-5 text-[#64748B]">{notice.detail}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
