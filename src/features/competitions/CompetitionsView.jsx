import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { competitions as initialData } from '../../data'
import StatCard from '../../components/StatCard'
import PageHeader from '../../components/PageHeader'
import Badge from '../../components/Badge'
import Btn from '../../components/Btn'
import SearchBar from '../../components/SearchBar'
import Icon from '../../components/Icon'
import CompetitionDetail from './CompetitionDetail'
import CreateModal from './CreateModal'

export default function CompetitionsView() {
  const { T } = useTheme()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Tous')
  const [showModal, setShowModal] = useState(false)
  const [detail, setDetail] = useState(null)
  const [list, setList] = useState(initialData)

  if (detail) return <CompetitionDetail comp={detail} onBack={() => setDetail(null)} />

  const filtered = list.filter((c) => {
    const match =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
    return match && (filter === 'Tous' || c.status === filter)
  })

  return (
    <div>
      <PageHeader
        title="Compétitions"
        subtitle="Gérez vos tournois de Flag Football"
        action={<Btn label="Nouvelle Compétition" icon="plus" onClick={() => setShowModal(true)} />}
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Total" value={list.length} icon="trophy" accent={T.red} />
        <StatCard label="À venir" value={list.filter((c) => c.status === 'À venir').length} icon="calendar" accent="#3B82F6" />
        <StatCard label="Total matchs" value={list.reduce((a, c) => a + c.matches, 0)} icon="ball" accent={T.gold} />
      </div>

      {/* Filters */}
      <div
        className="flex gap-2.5 items-center rounded-lg border px-3.5 py-3 mb-3.5"
        style={{ background: T.bgCard, borderColor: T.border }}
      >
        <SearchBar value={search} onChange={setSearch} placeholder="Rechercher une compétition ou un lieu…" />
        <div className="flex gap-1.5">
          {['Tous', 'En cours', 'À venir', 'Terminé'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-[5px] border font-roboto text-xs cursor-pointer transition-colors"
              style={{
                borderColor: filter === f ? T.red : T.border,
                background: filter === f ? T.redDim : 'transparent',
                color: filter === f ? T.red : T.textSec,
                fontWeight: filter === f ? 700 : 400,
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="flex items-center gap-3.5 rounded-theme border px-[18px] py-[15px] cursor-pointer transition-all duration-150"
            style={{
              background: T.bgCard,
              borderColor: T.border,
              boxShadow: T.cardShadow ?? T.shadow,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = T.red
              e.currentTarget.style.boxShadow = T.shadowHov
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = T.border
              e.currentTarget.style.boxShadow = T.cardShadow ?? T.shadow
              e.currentTarget.style.transform = 'none'
            }}
          >
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: T.redDim, border: '1px solid rgba(232,0,29,.2)' }}
            >
              <Icon name="trophy" size={18} color={T.red} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span
                  className="font-bold text-base whitespace-nowrap tracking-wide"
                  style={{ fontFamily: T.headingFont, color: T.white }}
                >
                  {c.name}
                </span>
                <Badge status={c.status} />
                <span
                  className="text-[11px] rounded-[3px] px-1.5 py-0.5 whitespace-nowrap"
                  style={{ color: T.textSec, background: 'rgba(255,255,255,.07)' }}
                >
                  {c.level}
                </span>
              </div>
              <div className="flex gap-3.5 text-xs flex-wrap" style={{ color: T.textSec }}>
                <span className="flex items-center gap-1">
                  <Icon name="map" size={11} color={T.textSec} />{c.location}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="calendar" size={11} color={T.textSec} />{c.dateStart} – {c.dateEnd}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="users" size={11} color={T.textSec} />{c.teams} équipes
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="ball" size={11} color={T.textSec} />{c.matches} matchs
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-1.5">
              <button
                onClick={() => setDetail(c)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] border font-roboto text-xs font-semibold cursor-pointer"
                style={{ borderColor: T.border, background: 'rgba(255,255,255,.06)', color: T.white }}
              >
                <Icon name="eye" size={13} color={T.white} /> Détail
              </button>
              <button
                className="p-1.5 rounded-[5px] border cursor-pointer"
                style={{ borderColor: T.border, background: 'transparent' }}
              >
                <Icon name="edit" size={13} color={T.textSec} />
              </button>
              <button
                className="p-1.5 rounded-[5px] border cursor-pointer"
                style={{ borderColor: 'rgba(232,0,29,.3)', background: 'rgba(232,0,29,.08)' }}
              >
                <Icon name="trash" size={13} color={T.red} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <CreateModal
          onClose={() => setShowModal(false)}
          onSave={(f) =>
            setList((p) => [...p, { ...f, id: p.length + 1, matches: 0, status: 'À venir' }])
          }
        />
      )}
    </div>
  )
}
