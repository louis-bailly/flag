import { useTheme } from '../contexts/ThemeContext'
import Icon from './Icon'

export default function StatCard({ label, value, icon, accent }) {
  const { T } = useTheme()
  const color = accent ?? T.red

  return (
    <div
      className="flex items-center gap-4 rounded-[10px] border p-5"
      style={{
        background: T.bgCard,
        borderColor: T.border,
        boxShadow: T.shadow,
      }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-lg"
        style={{
          background: `${color}22`,
          border: `1px solid ${color}33`,
        }}
      >
        <Icon name={icon} size={20} color={color} />
      </div>
      <div>
        <div
          className="font-oswald font-bold text-[28px] leading-none"
          style={{ color: T.isLight ? '#111827' : '#FFFFFF' }}
        >
          {value}
        </div>
        <div className="text-xs mt-1 tracking-wide" style={{ color: T.textSec }}>
          {label}
        </div>
      </div>
    </div>
  )
}
