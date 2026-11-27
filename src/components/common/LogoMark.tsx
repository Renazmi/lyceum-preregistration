import sealUrl from '../../Images/lyceum-seal.png'

type LogoMarkProps = {
  size?: 'sm' | 'md' | 'lg'
  caption?: boolean
}

const sizes = {
  sm: 'h-11 w-11',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
}

export function LogoMark({ size = 'md', caption = false }: LogoMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={sealUrl}
        alt="Lyceum of Capas official seal"
        className={`${sizes[size]} shrink-0 rounded-full bg-transparent object-contain`}
      />
      {caption && (
        <span className="text-[11px] font-medium tracking-wide text-[#64748B] uppercase">Official seal</span>
      )}
    </div>
  )
}
