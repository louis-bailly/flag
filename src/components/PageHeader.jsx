import { useTheme } from '../contexts/ThemeContext'

export default function PageHeader({ title, subtitle, action }) {
  const { T } = useTheme()

  return (
    <div className="mb-7">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1
            className="font-oswald font-bold text-[38px] tracking-[1.5px] leading-none uppercase whitespace-nowrap"
            style={{ color: T.white }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="font-roboto text-sm mt-1.5 tracking-wide whitespace-nowrap" style={{ color: T.textSec }}>
              {subtitle}
            </p>
          )}
          <div className="w-10 h-0.5 mt-2.5 rounded-sm" style={{ background: T.red }} />
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    </div>
  )
}
