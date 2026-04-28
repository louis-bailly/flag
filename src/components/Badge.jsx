const STATUS_STYLES = {
  'En cours':       { bg: 'rgba(0,200,80,.15)',   color: '#00C850', dot: '#00C850' },
  'À venir':        { bg: 'rgba(232,0,29,.15)',   color: '#E8001D', dot: '#E8001D' },
  'Terminé':        { bg: 'rgba(100,100,100,.12)', color: 'rgba(100,100,100,.8)', dot: 'rgba(100,100,100,.5)' },
  'Disponible':     { bg: 'rgba(0,200,80,.15)',   color: '#00C850', dot: '#00C850' },
  'Indisponible':   { bg: 'rgba(232,0,29,.15)',   color: '#E8001D', dot: '#E8001D' },
  'En maintenance': { bg: 'rgba(197,158,93,.15)', color: '#C59E5D', dot: '#C59E5D' },
}

export default function Badge({ status }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES['À venir']
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap"
      style={{ background: s.bg, color: s.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: s.dot }} />
      {status}
    </span>
  )
}
