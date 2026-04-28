import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { equipes } from '../../data'
import StatCard from '../../components/StatCard'
import PageHeader from '../../components/PageHeader'
import Btn from '../../components/Btn'
import SearchBar from '../../components/SearchBar'

export default function TeamsView() {
  const { T } = useTheme()
  const [search, setSearch] = useState('')
  const filtered = equipes.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.ville.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <PageHeader
        title="Équipes"
        subtitle="Gérez les équipes inscrites aux compétitions"
        action={<Btn label="Ajouter une équipe" icon="plus" />}
      />

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Total équipes" value={equipes.length} icon="users" accent="#3B82F6" />
        <StatCard label="Catégorie Open" value={equipes.filter((e) => e.categorie === 'Open').length} icon="trophy" accent={T.red} />
        <StatCard label="Joueurs" value={equipes.reduce((a, e) => a + e.joueurs, 0)} icon="users" accent="#00C850" />
      </div>

      <div
        className="rounded-lg border p-4"
        style={{ background: T.bgCard, borderColor: T.border }}
      >
        <div className="mb-3.5">
          <SearchBar value={search} onChange={setSearch} placeholder="Rechercher une équipe…" />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {filtered.map((eq) => (
            <div
              key={eq.id}
              className="border rounded-theme px-4 py-3.5 cursor-pointer transition-all duration-150"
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
              {/* Team header */}
              <div className="flex items-center gap-2.5 mb-3">
                <div
                  className="w-9 h-9 rounded-[7px] flex items-center justify-center font-oswald font-bold text-[13px] flex-shrink-0"
                  style={{ background: T.redDim, border: '1px solid rgba(232,0,29,.2)', color: T.red }}
                >
                  {eq.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div
                    className="font-oswald font-bold text-sm tracking-wide"
                    style={{ color: T.white }}
                  >
                    {eq.name}
                  </div>
                  <div className="text-[11px]" style={{ color: T.textSec }}>
                    {eq.ville} · {eq.categorie}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div
                className="flex justify-between border-t pt-2.5"
                style={{ borderColor: T.border }}
              >
                <div className="text-center">
                  <div className="font-oswald text-lg font-bold" style={{ color: T.white }}>
                    {eq.joueurs}
                  </div>
                  <div className="text-[10px]" style={{ color: T.textSec }}>joueurs</div>
                </div>
                <div className="text-center">
                  <div className="font-oswald text-lg font-bold" style={{ color: '#00C850' }}>
                    {eq.wins}
                  </div>
                  <div className="text-[10px]" style={{ color: T.textSec }}>victoires</div>
                </div>
                <div className="text-center">
                  <div className="font-oswald text-lg font-bold" style={{ color: T.red }}>
                    {eq.losses}
                  </div>
                  <div className="text-[10px]" style={{ color: T.textSec }}>défaites</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
