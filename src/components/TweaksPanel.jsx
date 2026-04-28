import { useState, useRef, useEffect, useCallback } from 'react'
import { useTheme, PRESETS } from '../contexts/ThemeContext'

function Section({ label }) {
  return (
    <div className="text-[10px] font-semibold uppercase tracking-[0.06em] pt-2.5 first:pt-0" style={{ color: 'rgba(41,38,27,.45)' }}>
      {label}
    </div>
  )
}

function ColorRow({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-2.5">
      <span className="text-[11.5px]" style={{ color: 'rgba(41,38,27,.72)', fontWeight: 500 }}>{label}</span>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-shrink-0 h-[22px] w-14 rounded-[6px] border cursor-pointer p-0"
        style={{ border: '.5px solid rgba(0,0,0,.1)', appearance: 'none' }}
      />
    </div>
  )
}

function RadioRow({ label, value, options, onChange }) {
  const trackRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const opts = options.map((o) => (typeof o === 'object' ? o : { value: o, label: o }))
  const n = opts.length
  const idx = Math.max(0, opts.findIndex((o) => o.value === value))
  const valueRef = useRef(value)
  valueRef.current = value

  const segAt = (clientX) => {
    const r = trackRef.current.getBoundingClientRect()
    const inner = r.width - 4
    const i = Math.floor(((clientX - r.left - 2) / inner) * n)
    return opts[Math.max(0, Math.min(n - 1, i))].value
  }

  const onPointerDown = (e) => {
    setDragging(true)
    const v0 = segAt(e.clientX)
    if (v0 !== valueRef.current) onChange(v0)
    const move = (ev) => {
      if (!trackRef.current) return
      const v = segAt(ev.clientX)
      if (v !== valueRef.current) onChange(v)
    }
    const up = () => {
      setDragging(false)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11.5px]" style={{ color: 'rgba(41,38,27,.72)', fontWeight: 500 }}>{label}</span>
      <div
        ref={trackRef}
        role="radiogroup"
        onPointerDown={onPointerDown}
        className="relative flex p-0.5 rounded-lg select-none"
        style={{ background: 'rgba(0,0,0,.06)' }}
      >
        {/* sliding thumb */}
        <div
          className="absolute top-0.5 bottom-0.5 rounded-[6px] transition-all duration-150"
          style={{
            left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
            width: `calc((100% - 4px) / ${n})`,
            background: 'rgba(255,255,255,.9)',
            boxShadow: '0 1px 2px rgba(0,0,0,.12)',
            transition: dragging ? 'none' : undefined,
          }}
        />
        {opts.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            className="relative z-10 flex-1 border-0 bg-transparent text-[11px] font-medium min-h-[22px] rounded-[6px] cursor-default py-1 px-1.5 leading-tight overflow-hidden"
            style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif', color: 'rgba(41,38,27,.8)' }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function TweaksPanel({ open, onClose }) {
  const { tweaks, setTweak, applyPreset } = useTheme()
  const panelRef = useRef(null)
  const offsetRef = useRef({ x: 16, y: 16 })
  const PAD = 16

  const clamp = useCallback(() => {
    const panel = panelRef.current
    if (!panel) return
    const w = panel.offsetWidth
    const h = panel.offsetHeight
    offsetRef.current = {
      x: Math.min(Math.max(PAD, window.innerWidth - w - PAD), Math.max(PAD, offsetRef.current.x)),
      y: Math.min(Math.max(PAD, window.innerHeight - h - PAD), Math.max(PAD, offsetRef.current.y)),
    }
    panel.style.right = offsetRef.current.x + 'px'
    panel.style.bottom = offsetRef.current.y + 'px'
  }, [])

  useEffect(() => {
    if (!open) return
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [open, clamp])

  const onDragStart = (e) => {
    const panel = panelRef.current
    if (!panel) return
    const r = panel.getBoundingClientRect()
    const sx = e.clientX
    const sy = e.clientY
    const startRight = window.innerWidth - r.right
    const startBottom = window.innerHeight - r.bottom
    const move = (ev) => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy),
      }
      clamp()
    }
    const up = () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }

  if (!open) return null

  return (
    <div
      ref={panelRef}
      className="fixed z-[9999] flex flex-col overflow-hidden"
      style={{
        right: offsetRef.current.x,
        bottom: offsetRef.current.y,
        width: 280,
        maxHeight: 'calc(100vh - 32px)',
        background: 'rgba(250,249,247,.92)',
        color: '#29261b',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        border: '.5px solid rgba(255,255,255,.6)',
        borderRadius: 14,
        boxShadow: '0 1px 0 rgba(255,255,255,.5) inset, 0 12px 40px rgba(0,0,0,.18)',
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif',
        fontSize: 11.5,
        lineHeight: 1.4,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 cursor-move select-none"
        onMouseDown={onDragStart}
      >
        <b className="text-xs font-semibold tracking-[0.01em]">Tweaks</b>
        <button
          className="flex items-center justify-center w-[22px] h-[22px] rounded-[6px] border-0 bg-transparent text-sm cursor-default"
          style={{ color: 'rgba(41,38,27,.55)' }}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={onClose}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,.06)'; e.currentTarget.style.color = '#29261b' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(41,38,27,.55)' }}
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2.5 px-3.5 pb-3.5 overflow-y-auto min-h-0" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(0,0,0,.15) transparent' }}>
        <Section label="Preset" />
        <RadioRow
          label="Thème"
          value={tweaks.preset}
          options={['gold', 'fffa']}
          onChange={applyPreset}
        />

        <Section label="Couleurs" />
        <ColorRow label="Accent" value={tweaks.accentColor} onChange={(v) => setTweak('accentColor', v)} />
        <ColorRow label="Fond" value={tweaks.bgColor} onChange={(v) => setTweak('bgColor', v)} />
        <ColorRow label="Cartes" value={tweaks.cardBg} onChange={(v) => setTweak('cardBg', v)} />
        <ColorRow label="Sidebar" value={tweaks.sidebarBg} onChange={(v) => setTweak('sidebarBg', v)} />

        <Section label="Style" />
        <RadioRow
          label="Rayons"
          value={tweaks.radius ?? 'md'}
          options={['sm', 'md', 'lg', 'pill']}
          onChange={(v) => setTweak('radius', v)}
        />
        <RadioRow
          label="Cartes"
          value={tweaks.cardStyle ?? 'elevated'}
          options={['flat', 'elevated', 'bold']}
          onChange={(v) => setTweak('cardStyle', v)}
        />
        <RadioRow
          label="Police"
          value={tweaks.font ?? 'oswald'}
          options={['oswald', 'roboto']}
          onChange={(v) => setTweak('font', v)}
        />
      </div>
    </div>
  )
}
