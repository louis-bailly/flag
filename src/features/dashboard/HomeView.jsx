import { useTheme } from '../../contexts/ThemeContext'
import { competitions } from '../../data'
import StatCard from '../../components/StatCard'
import PageHeader from '../../components/PageHeader'
import Badge from '../../components/Badge'
import Btn from '../../components/Btn'
import Icon from '../../components/Icon'
import logoSolo from '../../assets/logo-solo.png'

export default function HomeView({ onNav }) {
  const { T } = useTheme()

  return (
    <div>
      <PageHeader title="Tableau de bord" subtitle="Plateforme Flag Football — FFFA" />

      {/* Welcome banner */}
      <div
        className="flex items-center justify-between gap-3 flex-wrap px-5 py-3.5 rounded-theme border mb-5"
        style={{
          background: `linear-gradient(120deg, ${T.red}12 0%, ${T.red}04 100%)`,
          borderColor: `${T.red}22`,
          animation: 'fadeIn .4s ease',
        }}
      >
        <div className="min-w-0">
          <div
            className="font-bold text-[17px] tracking-wide leading-snug"
            style={{ fontFamily: T.headingFont, color: T.white }}
          >
            Bonjour, Admin FFFA
          </div>
          <div className="text-xs mt-0.5 leading-none" style={{ color: T.textMid }}>
            27 Avril 2026 — Saison en cours
          </div>
        </div>
        <div
          className="inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 flex-shrink-0"
          style={{ background: T.red }}
        >
          <Icon name="trophy" size={13} color="#fff" />
          <span className="font-roboto font-bold text-xs text-white tracking-wide whitespace-nowrap">
            1 compétition active
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3.5 mb-6 fade-up">
        <StatCard label="Compétitions actives" value="1" icon="trophy" accent={T.red} />
        <StatCard label="Équipes enregistrées" value="6" icon="users" accent="#3B82F6" />
        <StatCard label="Arbitres" value="5" icon="whistle" accent="#00C850" />
        <StatCard label="Stades" value="4" icon="stadium" accent={T.gold} />
      </div>

      {/* Bottom grid */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        {/* Recent competitions */}
        <div
          className="rounded-[10px] border p-5"
          style={{ background: T.bgCard, borderColor: T.border, boxShadow: T.shadow }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3
              className="text-[17px] font-bold uppercase tracking-wide"
              style={{ fontFamily: T.headingFont, color: T.white }}
            >
              Compétitions récentes
            </h3>
            <Btn label="Voir tout" onClick={() => onNav('competitions')} variant="ghost" small />
          </div>
          {competitions.slice(0, 3).map((c, i) => (
            <div
              key={c.id}
              className="flex items-center justify-between py-3"
              style={{ borderBottom: i < 2 ? `1px solid ${T.border}` : 'none' }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-[34px] h-[34px] rounded-[6px] flex items-center justify-center flex-shrink-0"
                  style={{ background: T.redDim, border: '1px solid rgba(232,0,29,.2)' }}
                >
                  <Icon name="trophy" size={15} color={T.red} />
                </div>
                <div>
                  <div className="font-roboto font-bold text-[13px]" style={{ color: T.white }}>
                    {c.name}
                  </div>
                  <div className="text-[11px]" style={{ color: T.textSec }}>{c.location}</div>
                </div>
              </div>
              <Badge status={c.status} />
            </div>
          ))}
        </div>

        {/* Next competition */}
        <div
          className="rounded-theme border relative overflow-hidden p-5"
          style={{
            background: 'linear-gradient(135deg, #1A0408 0%, #2C0810 100%)',
            borderColor: `${T.red}40`,
          }}
        >
          <div
            className="absolute top-0 right-0 w-[120px] h-[120px]"
            style={{ background: T.red, borderRadius: '0 10px 0 120px', opacity: 0.08 }}
          />
          <img
            src={logoSolo}
            alt=""
            className="absolute -right-5 -bottom-5 h-[130px]"
            style={{ opacity: 0.06 }}
          />
          <div
            className="text-[10px] font-roboto font-bold tracking-[2.5px] mb-2 uppercase flex items-center gap-1.5"
            style={{ color: T.red }}
          >
            <span className="w-4 h-0.5 rounded-sm inline-block" style={{ background: T.red }} />
            Prochaine compétition
          </div>
          <div className="font-oswald text-[20px] font-bold mb-1" style={{ color: '#FFFFFF' }}>
            Coupe Européenne
          </div>
          <div
            className="flex items-center gap-1.5 text-xs mb-1"
            style={{ color: 'rgba(255,255,255,.65)' }}
          >
            <Icon name="map" size={11} color="rgba(255,255,255,.65)" /> Berlin, Allemagne
          </div>
          <div
            className="flex items-center gap-1.5 text-xs mb-5"
            style={{ color: 'rgba(255,255,255,.65)' }}
          >
            <Icon name="calendar" size={11} color="rgba(255,255,255,.65)" /> 10/06 – 15/06/2026
          </div>
          <div className="flex gap-5">
            <div>
              <div className="font-oswald text-[26px] font-bold" style={{ color: T.red }}>18</div>
              <div className="text-[11px]" style={{ color: 'rgba(255,255,255,.5)' }}>équipes</div>
            </div>
            <div>
              <div className="font-oswald text-[26px] font-bold" style={{ color: T.red }}>102</div>
              <div className="text-[11px]" style={{ color: 'rgba(255,255,255,.5)' }}>matchs</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
