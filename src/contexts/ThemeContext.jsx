import { createContext, useContext, useState, useEffect } from 'react'

export const TWEAK_DEFAULTS = {
  preset: 'gold',
  accentColor: '#E9A517',
  bgColor: '#F5F0E8',
  cardBg: '#FFFFFF',
  sidebarBg: '#1C1412',
  radius: 'pill',
  cardStyle: 'bold',
  font: 'oswald',
}

export const PRESETS = {
  gold: { accentColor: '#E9A517', bgColor: '#F5F0E8', cardBg: '#FFFFFF', sidebarBg: '#1C1412' },
  fffa: { accentColor: '#E8001D', bgColor: '#EEF2F8', cardBg: '#FFFFFF', sidebarBg: '#12244A' },
}

const RADIUS_MAP = { sm: 6, md: 10, lg: 16, pill: 24 }
const FONT_MAP = {
  oswald: "'Oswald', sans-serif",
  roboto: "'Roboto Condensed', sans-serif",
}

function hexLum(hex) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000
}

function hexA(hex, a) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${a})`
}

export function makeT(tw) {
  const acc = tw.accentColor
  const lum = hexLum(tw.bgColor)
  const isLight = lum > 140
  const sbLum = hexLum(tw.sidebarBg)
  const sbLight = sbLum > 140

  const textMain = isLight ? '#111827' : '#FFFFFF'
  const textSec = isLight ? 'rgba(0,0,0,.50)' : 'rgba(255,255,255,.55)'
  const textMid = isLight ? 'rgba(0,0,0,.75)' : 'rgba(255,255,255,.80)'
  const border = isLight ? 'rgba(0,0,0,.10)' : 'rgba(255,255,255,.08)'
  const borderM = isLight ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.14)'

  const radius = RADIUS_MAP[tw.radius] ?? 10
  const headingFont = FONT_MAP[tw.font] ?? FONT_MAP.oswald
  const cardShadow =
    tw.cardStyle === 'flat'
      ? 'none'
      : tw.cardStyle === 'bold'
        ? isLight
          ? '0 8px 24px rgba(0,0,0,.14)'
          : '0 8px 24px rgba(0,0,0,.5)'
        : isLight
          ? '0 1px 3px rgba(0,0,0,.07), 0 4px 12px rgba(0,0,0,.05)'
          : '0 2px 8px rgba(0,0,0,.3)'

  return {
    bg: tw.bgColor,
    bgCard: tw.cardBg,
    bgSurf: tw.sidebarBg,
    red: acc,
    redDim: hexA(acc, 0.12),
    white: textMain,
    textSec,
    textMid,
    border,
    borderM,
    gold: '#C59E5D',
    isLight,
    sbLight,
    sbTextSec: sbLight ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.55)',
    sbTextMid: sbLight ? 'rgba(0,0,0,.75)' : 'rgba(255,255,255,.80)',
    sbBorder: sbLight ? 'rgba(0,0,0,.1)' : 'rgba(255,255,255,.08)',
    navActiveBg: acc,
    navActiveText: sbLight ? '#111' : '#fff',
    radius,
    headingFont,
    cardShadow,
    shadow: isLight
      ? '0 1px 3px rgba(0,0,0,.07), 0 4px 12px rgba(0,0,0,.05)'
      : '0 2px 8px rgba(0,0,0,.3)',
    shadowHov: isLight ? '0 4px 20px rgba(0,0,0,.12)' : '0 4px 20px rgba(0,0,0,.5)',
  }
}

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [tweaks, setTweaksState] = useState(TWEAK_DEFAULTS)

  const setTweak = (key, val) =>
    setTweaksState((prev) => ({ ...prev, [key]: val }))

  const applyPreset = (preset) => {
    const pv = PRESETS[preset]
    if (pv) setTweaksState((prev) => ({ ...prev, ...pv, preset }))
  }

  const T = makeT(tweaks)

  useEffect(() => {
    const root = document.documentElement
    const vars = {
      '--accent': T.red,
      '--accent-dim': T.redDim,
      '--card-bg': T.bgCard,
      '--sidebar-bg': T.bgSurf,
      '--theme-bg': T.bg,
      '--text-main': T.white,
      '--text-sec': T.textSec,
      '--text-mid': T.textMid,
      '--border': T.border,
      '--border-m': T.borderM,
      '--sb-text-sec': T.sbTextSec,
      '--sb-text-mid': T.sbTextMid,
      '--sb-border': T.sbBorder,
      '--radius': T.radius + 'px',
      '--shadow': T.shadow,
      '--shadow-hov': T.shadowHov,
      '--card-shadow': T.cardShadow,
    }
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
    document.body.style.background = T.bg
  }, [T])

  return (
    <ThemeContext.Provider value={{ tweaks, setTweak, applyPreset, T }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
