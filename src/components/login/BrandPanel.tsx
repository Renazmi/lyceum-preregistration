import { BookOpen, Landmark, Shield } from 'lucide-react'

const points = [
  {
    title: 'A clear path to enroll',
    text: 'Review your record, confirm the term, and begin your application in order.',
    icon: BookOpen,
  },
  {
    title: 'An institutional portal',
    text: 'Built for students of Lyceum of Capas during the official pre-enrollment period.',
    icon: Landmark,
  },
  {
    title: 'Privacy before you begin',
    text: 'Read the data privacy notice before you start your pre-enrollment.',
    icon: Shield,
  },
]

export function BrandPanel() {
  return (
    <section className="relative overflow-hidden bg-[#172554] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="absolute -top-24 right-[-80px] h-80 w-80 rounded-full border border-white/15" />
        <div className="absolute -top-10 right-6 h-52 w-52 rounded-full border border-[#C62828]/50" />
        <div className="absolute bottom-[-90px] left-[-60px] h-72 w-72 rounded-full bg-[#1565C0]/25" />
        <svg className="absolute right-0 bottom-0 h-40 w-72" viewBox="0 0 280 150" fill="none">
          <path d="M8 132 H272" stroke="white" strokeOpacity="0.28" />
          <path d="M36 132 V62 M78 132 V62 M120 132 V62 M162 132 V62 M204 132 V62 M246 132 V62" stroke="white" strokeOpacity="0.4" />
          <path d="M24 62 H256" stroke="white" strokeOpacity="0.45" />
          <path d="M140 62 L252 18 H28 Z" stroke="#EF9A9A" strokeOpacity="0.9" />
          <rect x="122" y="88" width="36" height="44" stroke="#90CAF9" strokeOpacity="0.8" />
        </svg>
      </div>

      <div className="relative z-10 flex h-full flex-col justify-center px-16 py-12 pb-36">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#90CAF9]">STUDENT PRE-ENROLLMENT PORTAL</p>
        <h2 className="mt-4 max-w-lg font-display text-[52px] leading-[1.15] text-white">Lyceum of Capas</h2>
        <div className="mt-6 h-1 w-16 bg-[#C62828]" />
        <p className="mt-6 max-w-md text-2xl leading-snug text-white/95">
          Your Gateway to Accessible and Quality Education
        </p>
        <ul className="mt-10 max-w-md space-y-4">
          {points.map((point) => (
            <li key={point.title} className="flex gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                <point.icon className="h-4 w-4 text-[#90CAF9]" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{point.title}</span>
                <span className="mt-0.5 block text-sm leading-5 text-white/70">{point.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-sm text-white/60">Academic Year 2026–2027 · First Semester</p>
      </div>
    </section>
  )
}
