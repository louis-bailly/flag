import { useTheme } from '../contexts/ThemeContext'
import Icon from './Icon'

export default function SearchBar({ value, onChange, placeholder }) {
  const { T } = useTheme()

  return (
    <div className="relative flex-1">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-35">
        <Icon name="search" size={15} color={T.white} />
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full py-2.5 pl-9 pr-4 rounded-[6px] font-roboto text-[13px] outline-none border"
        style={{
          background: T.isLight ? 'rgba(0,0,0,.04)' : 'rgba(255,255,255,.05)',
          borderColor: T.border,
          color: T.white,
        }}
      />
    </div>
  )
}
