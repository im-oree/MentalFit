import type { ReactNode } from 'react'

interface TopBarProps {
  title: string
  subtitle?: string
  actions?: ReactNode
  tall?: boolean
  compact?: boolean
  backgroundImage?: string
}

export function TopBar({ title, subtitle, actions, tall, compact, backgroundImage }: TopBarProps) {
  const height = compact ? 'h-[112px]' : tall ? 'h-[220px]' : 'h-[138px]'
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date())

  return (
    <header className={`safe-top relative overflow-hidden px-5 ${height}`}>
      {backgroundImage && (
        <>
          <img src={backgroundImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-paper" />
        </>
      )}
      <div className="relative z-10 flex h-full items-end justify-between gap-4 pb-4">
        <div className="min-w-0 flex-1">
          {subtitle && (
            <p className="mb-1.5 text-[11px] font-black uppercase tracking-[.16em] text-muted">
              {subtitle}
            </p>
          )}
          <h1 className={`truncate font-black tracking-[-0.055em] text-ink ${compact ? 'text-[30px]' : 'text-[36px]'}`}>
            {title}
          </h1>
          <p className="mt-1 text-xs font-bold text-muted">{formattedDate}</p>
        </div>
        {actions && (
          <div className="mb-1 flex shrink-0 items-center gap-2 [&>button]:rounded-full [&>button]:bg-white/85 [&>button]:shadow-[var(--shadow-soft)] [&>svg]:h-5 [&>svg]:w-5">
            {actions}
          </div>
        )}
      </div>
    </header>
  )
}
