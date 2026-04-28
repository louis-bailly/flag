import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { arbitres } from '../../data'
import StatCard from '../../components/StatCard'
import PageHeader from '../../components/PageHeader'
import Badge from '../../components/Badge'
import Btn from '../../components/Btn'
import SearchBar from '../../components/SearchBar'
import Icon from '../../components/Icon'

export default function RefereesView() {
  const { T } = useTheme()
  const [search, setSearch] = useState('')
  const filtered = arbitres.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader
        title="Arbitres"
        subtitle="Gérez le corps arbitral Flag Football"
        action={<Btn label="Ajouter un arbitre" icon="plus" />}
      />

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Total arbitres" value={arbitres.length} icon="whistle" accent="#00C850" />
        <StatCard label="Disponibles" value={arbitres.filter((a) => a.statut === 'Disponible').length} icon="check" accent="#3B82F6" />
        <StatCard label="Matchs arbitrés" value={arbitres.reduce((a, b) => a + b.matchs, 0)} icon="trophy" accent={T.gold} />
      </div>

      <div
        className="rounded-theme border overflow-hidden"
        style={{ background: T.bgCard, borderColor: T.border, boxShadow: T.cardShadow ?? T.shadow }}
      >
        <div className="px-3.5 py-3 border-b" style={{ borderColor: T.border }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Rechercher un arbitre…" />
        </div>
        <table className="w-full" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,.03)' }}>
              {['Nom', 'Niveau', 'Région', 'Matchs', 'Statut', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="text-left font-roboto font-semibold text-[11px] uppercase tracking-wide border-b"
                  style={{ padding: '10px 16px', color: T.textSec, borderColor: T.border }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr
                key={a.id}
                className="border-b transition-colors"
                style={{ borderColor: T.border }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.03)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '12px 16px' }}>
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-[30px] h-[30px] rounded-full flex items-center justify-center font-oswald font-bold text-[11px] flex-shrink-0"
                      style={{
                        background: T.redDim,
                        border: '1px solid rgba(232,0,29,.25)',
                        color: T.red,
                      }}
                    >
                      {a.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span className="font-roboto font-semibold text-[13px]" style={{ color: T.white }}>
                      {a.name}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span className="text-xs" style={{ color: T.textMid }}>{a.niveau}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span className="text-xs" style={{ color: T.textSec }}>{a.region}</span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span className="font-oswald font-bold text-base" style={{ color: T.red }}>
                    {a.matchs}
                  </span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <Badge status={a.statut} />
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div className="flex gap-1.5">
                    <button
                      className="p-[5px] rounded border cursor-pointer"
                      style={{ borderColor: T.border, background: 'transparent' }}
                    >
                      <Icon name="edit" size={12} color={T.textSec} />
                    </button>
                    <button
                      className="p-[5px] rounded border cursor-pointer"
                      style={{ borderColor: 'rgba(232,0,29,.3)', background: 'rgba(232,0,29,.08)' }}
                    >
                      <Icon name="trash" size={12} color={T.red} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
