import { useTheme } from '../contexts/ThemeContext'
import Icon from './Icon'

export default function Btn({ label, icon, onClick, variant = 'primary', small = false }) {
  const { T } = useTheme()

  const styles = {
    primary: { bg: T.red, color: '#FFFFFF', border: 'none', shadow: `0 2px 8px ${T.red}44` },
    ghost: {
      bg: T.isLight ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.07)',
      color: T.textMid,
      border: `1px solid ${T.border}`,
      shadow: 'none',
    },
    danger: {
      bg: `${T.red}18`,
      color: T.red,
      border: `1px solid ${T.red}44`,
      shadow: 'none',
    },
  }

  const s = styles[variant] ?? styles.primary

  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 font-roboto font-bold tracking-wide cursor-pointer transition-all duration-150 whitespace-nowrap rounded-[6px]"
      style={{
        padding: small ? '7px 16px' : '10px 22px',
        fontSize: small ? 13 : 14,
        background: s.bg,
        color: s.color,
        border: s.border ?? 'none',
        boxShadow: s.shadow,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '.88'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1'
        e.currentTarget.style.transform = 'none'
      }}
    >
      {icon && <Icon name={icon} size={small ? 13 : 15} color={s.color} />}
      {label}
    </button>
  )
}
