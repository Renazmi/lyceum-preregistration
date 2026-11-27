import type { ReactNode } from 'react'
import capasSealUrl from '../../Images/capas-seal.png'
import { LogoMark } from '../common/LogoMark'

const collected = [
  'Name, birth date, place of birth, age, and sex',
  'Civil status, nationality, and religion',
  'Home and mailing address, telephone and mobile number',
  'Educational background, previous schools attended, and academic records',
  'Parents, guardian, and emergency contact details',
  'Medical and health records relevant to student welfare',
  'Disciplinary records, where lawful and necessary',
  'Scholarship, financial assistance, and payment records',
  'Other information needed for admission, registration, and enrollment',
]

const purposes = [
  'Process pre-registration, admission, registration, and enrollment',
  'Verify what you submit against institutional records',
  'Keep academic records, class lists, and grades',
  'Track academic progress, year level, and graduation eligibility',
  'Review performance with faculty and authorized officials',
  'Administer scholarships, financial assistance, and subsidies',
  'Answer inquiries from students, parents, and guardians',
  'Comply with legal obligations and lawful orders',
]

const sharing = [
  'Parents or legal guardians, as permitted by law and institutional policy',
  'School officials and personnel with a legitimate educational interest',
  'Service providers supporting academic information systems, bound by confidentiality and security obligations',
  'Benefactors and donors, for scholarship, subsidy, and financial assistance purposes',
  'Government agencies such as CHED, DepEd, TESDA, PRC, the Bureau of Immigration, DFA, BIR, and the National Privacy Commission, when permitted or required by law',
  'Courts and tribunals upon a validly issued subpoena or lawful order',
  'Employers or other institutions verifying records, only with your written consent',
  'Official bulletin boards, the college website, and social media, for graduates, honor students, awardees, and board passers',
]

const rights = [
  'Right to be informed',
  'Right to object to processing',
  'Right to access your information',
  'Right to rectify inaccurate or incomplete information',
  'Right to erasure or blocking, where applicable',
  'Right to data portability, where applicable',
  'Right to file a complaint with the National Privacy Commission',
  'Right to claim damages, where applicable',
]

function NoticeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-[#E2E8F0] pt-4">
      <h3 className="text-[13px] font-bold tracking-[0.08em] text-[#172554] uppercase">{title}</h3>
      <div className="mt-2 space-y-2 text-[13px] leading-6 text-[#334155]">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1565C0]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function PrivacyNotice() {
  return (
    <article className="text-[#1E293B]">
      <header className="border-b-2 border-[#172554] pb-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <LogoMark size="sm" />
          <img
            src={capasSealUrl}
            alt="Municipality of Capas official seal"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C62828]">LYCEUM OF CAPAS</p>
            <h2 className="font-display text-xl leading-tight text-[#172554] sm:text-2xl">Data Privacy Notice</h2>
            <p className="text-[11px] text-[#64748B]">A.Y. 2026–2027 · For students, parents, and legal guardians</p>
          </div>
        </div>
      </header>

      <div className="mt-4 space-y-4">
        <p className="text-[13px] leading-6 text-[#334155]">
          Lyceum of Capas respects the privacy and confidentiality of every student, parent, and legal guardian. We
          process personal and sensitive personal information in line with the Data Privacy Act of 2012 (Republic Act
          No. 10173), its implementing rules and regulations, and other applicable Philippine laws. This notice explains
          what we collect, why we need it, who receives it, how it is protected, and the choices available to you.
        </p>

        <NoticeSection title="Information we collect">
          <p>
            Whether you submit information through this portal or in hard copy at the Registrar&apos;s Office, we collect
            only what is needed for admission, registration, enrollment, and related academic services, including:
          </p>
          <List items={collected} />
        </NoticeSection>

        <NoticeSection title="How we use and process it">
          <p>Your information is used only for lawful purposes connected to your education, including to:</p>
          <List items={purposes} />
          <p>
            Information is processed only to the extent necessary for these purposes. It is not sold, rented, or used
            for unrelated commercial purposes.
          </p>
        </NoticeSection>

        <NoticeSection title="When we share it">
          <p>
            We disclose or share your information only when permitted or required by law, rules, and regulations, and in
            the following circumstances:
          </p>
          <ul className="space-y-1">
            {sharing.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#172554]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            Every recipient is expected to observe confidentiality and to use the information only for the purpose for
            which it was shared.
          </p>
        </NoticeSection>

        <NoticeSection title="How we protect and keep it">
          <p>
            Records, in hard copy or electronic form, stay with the Office of the Registrar and authorized institutional
            systems. Access is limited to personnel who need the information to perform their duties, and changes to
            student records follow prescribed forms and procedures.
          </p>
          <p>
            Information is retained for historical and future reference and, unless a longer period is required by law
            or institutional policy, securely disposed of when no longer needed. This notice may be updated as needed;
            the current version is always available through this portal.
          </p>
        </NoticeSection>

        <NoticeSection title="Your rights">
          <p>
            Subject to the conditions and exceptions provided by law, students, parents, and legal guardians may
            exercise the following rights:
          </p>
          <List items={rights} />
          <p>
            Requests to access, correct, or object to the processing of information may be sent to the Data Protection
            Officer.
          </p>
        </NoticeSection>

        <NoticeSection title="Contact the Data Protection Officer">
          <dl className="space-y-1">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-[#64748B] sm:w-40">Office</dt>
              <dd>Lyceum of Capas, Office of the Data Protection Officer</dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-[#64748B] sm:w-40">Data Protection Officer</dt>
              <dd>[Official DPO Name]</dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-[#64748B] sm:w-40">Address</dt>
              <dd>[Official Institutional Address], Capas, Tarlac, Philippines</dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-[#64748B] sm:w-40">Contact number</dt>
              <dd>[Official Contact Number]</dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-[#64748B] sm:w-40">Email</dt>
              <dd>[Official Privacy Email]</dd>
            </div>
          </dl>
          <p className="text-xs text-[#64748B]">Last updated: 27 November 2026.</p>
        </NoticeSection>
      </div>
    </article>
  )
}
