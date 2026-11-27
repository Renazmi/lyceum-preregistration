type FooterLinksProps = {
  onPrivacy: () => void
  onTerms: () => void
  onContact: () => void
  tone?: 'light' | 'plain'
}

export function FooterLinks({ onPrivacy, onTerms, onContact, tone = 'plain' }: FooterLinksProps) {
  const linkClass =
    tone === 'light'
      ? 'text-white/80 hover:text-white'
      : 'text-[#1565C0] hover:text-[#0D47A1]'

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
      <p className={tone === 'light' ? 'text-white/70' : 'text-[#64748B]'}>
        © 2026 Lyceum of Capas. All Rights Reserved.
      </p>
      <nav className="flex items-center gap-4">
        <button type="button" onClick={onPrivacy} className={linkClass}>
          Data Privacy Notice
        </button>
        <button type="button" onClick={onTerms} className={linkClass}>
          Terms and Conditions
        </button>
        <button type="button" onClick={onContact} className={linkClass}>
          Contact the Registrar
        </button>
      </nav>
    </div>
  )
}
