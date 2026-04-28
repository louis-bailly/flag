import { useTheme } from '../../contexts/ThemeContext'
import { stades } from '../../data'
import PageHeader from '../../components/PageHeader'
import Badge from '../../components/Badge'
import Btn from '../../components/Btn'
import Icon from '../../components/Icon'

export default function StadiumsView() {
  const { T } = useTheme()

  return (
    <div>
      <PageHeader
        title="Stades"
        subtitle="Gérez les terrains et installations sportives"
        action={<Btn label="Ajouter un stade" icon="plus" />}
      />
      <div className="grid grid-cols-2 gap-3">
        {stades.map((s) => (
          <div
            key={s.id}
            className="rounded-theme border p-[18px] cursor-pointer transition-all duration-150"
            style={{
              background: T.bgCard,
              borderColor: T.border,
              boxShadow: T.cardShadow ?? T.shadow,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = T.red
              e.currentTarget.style.boxShadow = T.shadowHov
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = T.border
              e.currentTarget.style.boxShadow = T.cardShadow ?? T.shadow
            }}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-[38px] h-[38px] rounded-[7px] flex items-center justify-center flex-shrink-0"
                  style={{ background: T.redDim, border: '1px solid rgba(232,0,29,.2)' }}
                >
                  <Icon name="stadium" size={16} color={T.red} />
                </div>
                <div>
                  <div
                    className="font-oswald text-[15px] font-bold tracking-wide"
                    style={{ color: T.white }}
                  >
                    {s.name}
                  </div>
                  <div className="text-xs" style={{ color: T.textSec }}>{s.ville}</div>
                </div>
              </div>
              <Badge status={s.statut} />
            </div>
            <div
              className="flex gap-[18px] text-xs border-t pt-2.5"
              style={{ borderColor: T.border }}
            >
              <span style={{ color: T.textSec }}>
                Capacité :{' '}
                <strong style={{ color: T.white }}>{s.capacite.toLocaleString()}</strong>
              </span>
              <span style={{ color: T.textSec }}>
                Terrain : <strong style={{ color: T.white }}>{s.terrain}</strong>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
