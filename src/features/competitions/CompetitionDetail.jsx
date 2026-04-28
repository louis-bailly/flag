import { useTheme } from '../../contexts/ThemeContext'
import { equipes } from '../../data'
import StatCard from '../../components/StatCard'
import Badge from '../../components/Badge'
import Btn from '../../components/Btn'
import Icon from '../../components/Icon'

export default function CompetitionDetail({ comp, onBack }) {
  const { T } = useTheme()

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer font-roboto text-[13px] mb-5"
        style={{ color: T.textSec }}
      >
        <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Retour
      </button>

      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <h1
              className="font-bold text-[32px] uppercase tracking-wide"
              style={{ fontFamily: T.headingFont, color: T.white }}
            >
              {comp.name}
            </h1>
            <Badge status={comp.status} />
          </div>
          <div className="flex gap-[18px] text-[13px]" style={{ color: T.textSec }}>
            <span className="flex items-center gap-1.5">
              <Icon name="map" size={13} color={T.textSec} />
              {comp.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="calendar" size={13} color={T.textSec} />
              {comp.dateStart} – {comp.dateEnd}
            </span>
          </div>
          <div className="w-9 h-0.5 mt-2.5 rounded-sm" style={{ background: T.red }} />
        </div>
        <div className="flex gap-2">
          <Btn label="Modifier" icon="edit" variant="ghost" small />
          <Btn label="Supprimer" icon="trash" variant="danger" small />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <StatCard label="Équipes" value={comp.teams} icon="users" accent="#3B82F6" />
        <StatCard label="Matchs" value={comp.matches} icon="trophy" accent={T.red} />
        <StatCard label="Catégorie" value={comp.category} icon="ball" accent="#00C850" />
        <StatCard label="Niveau" value={comp.level} icon="stadium" accent={T.gold} />
      </div>

      {/* Teams */}
      <div
        className="rounded-[10px] border p-5"
        style={{ background: T.bgCard, borderColor: T.border }}
      >
        <h3
          className="font-oswald text-base font-semibold uppercase tracking-wide mb-4"
          style={{ color: T.white }}
        >
          Équipes participantes
        </h3>
        <div className="grid grid-cols-3 gap-2.5">
          {equipes.map((eq) => (
            <div
              key={eq.id}
              className="flex items-center gap-2.5 rounded-[7px] border px-3.5 py-[11px]"
              style={{ borderColor: T.border, background: 'rgba(255,255,255,.03)' }}
            >
              <div
                className="w-8 h-8 rounded-[6px] flex items-center justify-center font-oswald font-bold text-xs flex-shrink-0"
                style={{ background: T.redDim, color: T.red }}
              >
                {eq.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-roboto font-bold text-[13px]" style={{ color: T.white }}>
                  {eq.name}
                </div>
                <div className="text-[11px]" style={{ color: T.textSec }}>{eq.ville}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
