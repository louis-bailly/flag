import { useTheme } from '../../contexts/ThemeContext'
import PageHeader from '../../components/PageHeader'
import Btn from '../../components/Btn'

const SECTIONS = [
  {
    title: 'Compte administrateur',
    fields: [
      { l: 'Nom', v: 'Admin FFFA' },
      { l: 'Email', v: 'admin@fffa.fr' },
      { l: 'Rôle', v: 'Super Admin' },
    ],
  },
  {
    title: 'Notifications',
    fields: [
      { l: 'Email de contact', v: 'contact@fffa.fr' },
      { l: 'Langue', v: 'Français' },
    ],
  },
]

export default function SettingsView() {
  const { T } = useTheme()

  return (
    <div>
      <PageHeader title="Paramètres" subtitle="Configuration de la plateforme" />
      <div className="grid grid-cols-2 gap-4">
        {SECTIONS.map((sec) => (
          <div
            key={sec.title}
            className="rounded-lg border p-5"
            style={{ background: T.bgCard, borderColor: T.border }}
          >
            <h3
              className="font-oswald text-base font-semibold uppercase tracking-wide mb-[18px]"
              style={{ color: T.white }}
            >
              {sec.title}
            </h3>
            {sec.fields.map((f) => (
              <div key={f.l} className="mb-3">
                <label className="flex flex-col gap-1.5">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wide"
                    style={{ color: T.textSec }}
                  >
                    {f.l}
                  </span>
                  <input
                    defaultValue={f.v}
                    className="font-roboto text-[13px] rounded-[5px] border outline-none"
                    style={{
                      padding: '9px 12px',
                      background: T.isLight ? 'rgba(0,0,0,.04)' : 'rgba(255,255,255,.05)',
                      borderColor: T.border,
                      color: T.white,
                    }}
                  />
                </label>
              </div>
            ))}
            <Btn label="Enregistrer" icon="check" small />
          </div>
        ))}
      </div>
    </div>
  )
}
