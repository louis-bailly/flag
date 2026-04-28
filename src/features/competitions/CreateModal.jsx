import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Btn from '../../components/Btn'
import Icon from '../../components/Icon'

export default function CreateModal({ onClose, onSave }) {
  const { T } = useTheme()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', location: '', dateStart: '', dateEnd: '',
    category: 'Open', level: 'National', teams: 8,
  })
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const inputStyle = {
    padding: '10px 13px',
    borderRadius: 6,
    border: `1px solid ${T.border}`,
    background: T.isLight ? 'rgba(0,0,0,.04)' : 'rgba(255,255,255,.05)',
    fontFamily: 'Roboto Condensed, sans-serif',
    fontSize: 13,
    color: T.white,
    outline: 'none',
  }

  const labelStyle = {
    fontFamily: 'Roboto Condensed, sans-serif',
    fontWeight: 600,
    fontSize: 12,
    color: T.textSec,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,.7)' }}>
      <div
        className="w-[600px] max-h-[90vh] overflow-auto rounded-xl border"
        style={{
          background: T.bgSurf,
          borderColor: T.border,
          boxShadow: '0 30px 80px rgba(0,0,0,.6)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-[18px] border-b"
          style={{ borderColor: T.border }}
        >
          <div>
            <h2
              className="font-oswald text-[22px] font-bold uppercase tracking-wide"
              style={{ color: T.white }}
            >
              Nouvelle Compétition
            </h2>
            <p className="text-xs mt-0.5" style={{ color: T.textSec }}>
              Étape {step} / 2
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 border-none bg-transparent cursor-pointer"
          >
            <Icon name="x" size={18} color={T.textSec} />
          </button>
        </div>

        {/* Steps */}
        <div className="flex border-b" style={{ borderColor: T.border }}>
          {['Informations', 'Configuration'].map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i + 1)}
              className="flex-1 py-3 text-[13px] font-roboto border-none bg-transparent cursor-pointer border-b-2 transition-colors"
              style={{
                color: step === i + 1 ? T.white : T.textSec,
                fontWeight: step === i + 1 ? 700 : 400,
                borderBottomColor: step === i + 1 ? T.red : 'transparent',
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-5">
          {step === 1 ? (
            <div className="flex flex-col gap-3.5">
              {[
                ['Nom de la compétition', 'name', 'text', 'Ex: Championnat National Flag 2026'],
                ['Lieu', 'location', 'text', 'Ex: Paris, France'],
              ].map(([label, key, type, ph]) => (
                <label key={key} className="flex flex-col gap-1.5">
                  <span style={labelStyle}>{label}</span>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => set(key, e.target.value)}
                    placeholder={ph}
                    style={inputStyle}
                  />
                </label>
              ))}
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Date de début', 'dateStart', 'date'],
                  ['Date de fin', 'dateEnd', 'date'],
                ].map(([label, key, type]) => (
                  <label key={key} className="flex flex-col gap-1.5">
                    <span style={labelStyle}>{label}</span>
                    <input
                      type={type}
                      value={form[key]}
                      onChange={(e) => set(key, e.target.value)}
                      style={inputStyle}
                    />
                  </label>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {[
                ['Catégorie', 'category', ['Open', 'U18', 'U16', 'Mixte']],
                ['Niveau', 'level', ['National', 'International', 'Régional']],
              ].map(([label, key, opts]) => (
                <label key={key} className="flex flex-col gap-1.5">
                  <span style={labelStyle}>{label}</span>
                  <select
                    value={form[key]}
                    onChange={(e) => set(key, e.target.value)}
                    style={{ ...inputStyle, background: T.bgCard }}
                  >
                    {opts.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
              ))}
              <label className="flex flex-col gap-1.5">
                <span style={labelStyle}>
                  Nombre d'équipes :{' '}
                  <strong style={{ color: T.red }}>{form.teams}</strong>
                </span>
                <input
                  type="range"
                  min={4}
                  max={32}
                  step={2}
                  value={form.teams}
                  onChange={(e) => set('teams', +e.target.value)}
                  className="w-full"
                  style={{ accentColor: T.red }}
                />
                <div className="flex justify-between text-[11px]" style={{ color: T.textSec }}>
                  <span>4</span>
                  <span>32</span>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex justify-end gap-2 px-5 py-3.5 border-t"
          style={{ borderColor: T.border }}
        >
          <Btn label="Annuler" onClick={onClose} variant="ghost" small />
          {step === 1 ? (
            <Btn label="Suivant →" onClick={() => setStep(2)} variant="primary" small />
          ) : (
            <>
              <Btn label="← Précédent" onClick={() => setStep(1)} variant="ghost" small />
              <Btn
                label="Créer"
                icon="check"
                onClick={() => { onSave(form); onClose() }}
                variant="primary"
                small
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
