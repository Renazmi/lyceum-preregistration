import { useEffect, useRef, useState } from 'react'
import { Bell, ChevronDown, LogOut } from 'lucide-react'
import type { PortalNotification } from '../../types'
import type { Student } from '../../types'
import { LogoMark } from '../common/LogoMark'

type TopBarProps = {
  student: Student
  notifications: PortalNotification[]
  readIds: string[]
  onMarkRead: (id: string) => void
  onMarkAll: () => void
  onClear: () => void
  onLogout: () => void
}

export function TopBar({ student, notifications, readIds, onMarkRead, onMarkAll, onClear, onLogout }: TopBarProps) {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const noticeRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)
  const unread = notifications.filter((item) => !readIds.includes(item.id)).length

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (noticeRef.current && !noticeRef.current.contains(target)) setNoticeOpen(false)
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
      <div className="flex h-[72px] items-center gap-6 px-8">
        <div className="flex items-center gap-3">
          <LogoMark size="sm" />
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-wide text-[#172554]">LYCEUM OF CAPAS</p>
            <p className="text-xs text-[#64748B]">Student Pre-Enrollment Portal</p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs">
            <span className="text-[#64748B]">Academic Year</span>
            <span className="font-semibold text-[#172554]">{student.academicYear}</span>
            <span className="mx-1 h-3 w-px bg-[#E2E8F0]" />
            <span className="text-[#64748B]">Semester</span>
            <span className="font-semibold text-[#172554]">{student.semester}</span>
          </div>

          <div className="relative" ref={noticeRef}>
            <button
              type="button"
              onClick={() => {
                setNoticeOpen((open) => !open)
                setProfileOpen(false)
              }}
              className="relative rounded-lg border border-[#E2E8F0] p-2 text-[#172554] hover:bg-[#F8FAFC]"
              aria-label="Notifications"
              aria-expanded={noticeOpen}
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C62828] px-1 text-[10px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
            {noticeOpen && (
              <div className="absolute right-0 mt-2 w-[360px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_rgba(23,37,84,0.1)]">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
                  <p className="text-sm font-semibold text-[#172554]">Notifications</p>
                  <div className="flex gap-3 text-xs font-semibold">
                    <button type="button" onClick={onMarkAll} className="text-[#1565C0] hover:text-[#0D47A1]">
                      Mark all read
                    </button>
                    <button type="button" onClick={onClear} className="text-[#64748B] hover:text-[#1E293B]">
                      Clear
                    </button>
                  </div>
                </div>
                {notifications.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-[#64748B]">No notifications.</p>
                ) : (
                  <ul>
                    {notifications.map((item) => {
                      const unreadItem = !readIds.includes(item.id)
                      return (
                        <li key={item.id} className="border-b border-[#F1F5F9] last:border-b-0">
                          <button
                            type="button"
                            onClick={() => onMarkRead(item.id)}
                            className="flex w-full gap-3 px-4 py-3 text-left hover:bg-[#F8FAFC]"
                          >
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${unreadItem ? 'bg-[#1565C0]' : 'bg-transparent'}`}
                            />
                            <span>
                              <span className="block text-sm font-semibold text-[#1E293B]">{item.title}</span>
                              <span className="mt-0.5 block text-xs leading-5 text-[#64748B]">{item.body}</span>
                              <span className="mt-1 block text-[11px] text-[#94A3B8]">{item.time}</span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((open) => !open)
                setNoticeOpen(false)
              }}
              className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] py-1 pr-2 pl-1 hover:bg-[#F8FAFC]"
              aria-expanded={profileOpen}
              aria-label="Student profile menu"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F2FD] text-xs font-bold text-[#1565C0]">
                {student.initials}
              </span>
              <span className="text-left leading-tight">
                <span className="block text-sm font-semibold text-[#1E293B]">{student.fullName}</span>
                <span className="block text-[11px] text-[#64748B]">{student.studentId}</span>
              </span>
              <ChevronDown className="h-4 w-4 text-[#64748B]" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_rgba(23,37,84,0.1)]">
                <div className="border-b border-[#E2E8F0] px-4 py-3">
                  <p className="text-sm font-semibold text-[#172554]">{student.fullName}</p>
                  <p className="text-xs text-[#64748B]">{student.studentId}</p>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    {student.program}
                    <span className="block">{student.yearLevel}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-semibold text-[#C62828] hover:bg-[#FEF2F2]"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
