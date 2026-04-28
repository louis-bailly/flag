import { useTheme } from '../contexts/ThemeContext'
import Icon from './Icon'
import logoFull from '../assets/logo-full.png'

const NAV = [
  { id: 'home',         label: 'Accueil',      icon: 'home' },
  { id: 'competitions', label: 'Compétitions', icon: 'trophy' },
  { id: 'equipes',      label: 'Équipes',      icon: 'users' },
  { id: 'arbitres',     label: 'Arbitres',     icon: 'whistle' },
  { id: 'stades',       label: 'Stades',       icon: 'stadium' },
  { id: 'parametres',   label: 'Paramètres',   icon: 'settings' },
]

export default function Sidebar({ active, onNav, onTweaks }) {
  const { T } = useTheme()

  return (
    <aside
      className="flex flex-col border-r relative z-10"
      style={{
        width: 248,
        minWidth: 248,
        height: '100vh',
        background: T.bgSurf,
        borderColor: T.sbBorder,
        backgroundImage: T.sbLight
          ? 'none'
          : `linear-gradient(180deg, ${T.bgSurf} 0%, ${T.bgSurf}f0 60%, ${T.bgSurf}cc 100%)`,
      }}
    >
      {/* Logo */}
      <div
        className="px-5 pt-7 pb-5 border-b"
        style={{
          borderColor: T.sbBorder,
          background: T.sbLight ? 'rgba(0,0,0,.04)' : 'rgba(255,255,255,.03)',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <img
            src={logoFull}
            alt="FFFA"
            className="h-12 w-auto object-contain block"
            style={{ filter: T.sbLight ? 'invert(1)' : 'brightness(1.1)' }}
          />
          <div className="w-6 h-0.5 rounded-sm" style={{ background: T.red }} />
          <span
            className="font-roboto text-[10px] tracking-[3px] uppercase font-bold text-center block"
            style={{ color: T.sbLight ? 'rgba(0,0,0,.65)' : 'rgba(255,255,255,.7)' }}
          >
            Flag Football
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3.5">
        {NAV.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="w-full flex items-center gap-2.5 py-2.5 rounded-[6px] border-none cursor-pointer font-roboto text-sm text-left mb-0.5 relative transition-all duration-150"
              style={{
                paddingLeft: 12,
                paddingRight: 12,
                background: isActive ? `${T.navActiveBg}22` : 'transparent',
                color: isActive ? T.red : T.sbTextMid,
                fontWeight: isActive ? 700 : 400,
                letterSpacing: 0.2,
                borderLeft: isActive ? `3px solid ${T.red}` : '3px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  e.currentTarget.style.background = T.sbLight
                    ? 'rgba(0,0,0,.06)'
                    : 'rgba(255,255,255,.06)'
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent'
              }}
            >
              <Icon name={item.icon} size={16} color={isActive ? T.red : T.sbTextMid} />
              {item.label}
              {isActive && (
                <span className="ml-auto opacity-60">
                  <Icon name="arrow" size={13} color={T.red} />
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-2.5 border-t" style={{ borderColor: T.sbBorder }}>
        {/* Language switcher */}
        <div className="flex justify-center mb-2">
          <div
            className="flex gap-1 rounded-[6px] px-2.5 py-1.5"
            style={{ background: T.sbLight ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.06)' }}
          >
            <button
              className="px-3 py-1 rounded text-xs font-roboto font-bold border-none cursor-pointer"
              style={{ background: T.sbLight ? '#111' : T.white, color: T.sbLight ? '#fff' : '#111' }}
            >
              FR
            </button>
            <button
              className="px-3 py-1 rounded text-xs font-roboto border-none cursor-pointer"
              style={{ background: 'transparent', color: T.sbTextSec }}
            >
              EN
            </button>
          </div>
        </div>

        {/* Tweaks button */}
        <button
          onClick={onTweaks}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-[6px] border font-roboto font-bold text-[13px] cursor-pointer transition-all duration-150 mb-2"
          style={{
            borderColor: `${T.red}44`,
            background: `${T.red}10`,
            color: T.red,
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = `${T.red}20`}
          onMouseLeave={(e) => e.currentTarget.style.background = `${T.red}10`}
        >
          <Icon name="sliders" size={14} color={T.red} />
          Tweaks
        </button>

        {/* Logout */}
        <button
          className="w-full flex items-center justify-center gap-2.5 px-3.5 py-2.5 rounded-[6px] border font-roboto font-bold text-[13px] cursor-pointer transition-all duration-150"
          style={{
            borderColor: 'rgba(232,0,29,.4)',
            background: 'rgba(232,0,29,.1)',
            color: '#E8001D',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(232,0,29,.2)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(232,0,29,.1)')}
        >
          <Icon name="logout" size={15} color="#E8001D" />
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
