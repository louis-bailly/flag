import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import logoOriginal from '../../assets/logo-full-original.png'

export default function LoginView({ onLogin }) {
  const { T } = useTheme()
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')

  return (
    <div className="min-h-screen flex items-stretch overflow-hidden" style={{ background: T.bg }}>
      {/* Left panel */}
      <div
        className="flex-1 flex items-center justify-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0D0F1A 0%, #1A0408 50%, #2C0810 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 50%, rgba(232,0,29,.08) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(232,0,29,.05) 0%, transparent 50%)',
          }}
        />
        <div
          className="absolute -top-15 -right-15 w-[300px] h-[300px] rounded-full"
          style={{ border: '1px solid rgba(232,0,29,.08)' }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full"
          style={{ border: '1px solid rgba(232,0,29,.06)' }}
        />
        <div className="text-center relative z-10 px-10">
          <img
            src={logoOriginal}
            alt="FFFA"
            className="h-[120px] mx-auto mb-7"
            style={{ filter: 'drop-shadow(0 0 40px rgba(232,0,29,.3)) brightness(1.05)' }}
          />
          <div
            className="w-10 h-0.5 mx-auto mb-4 rounded-sm"
            style={{ background: T.red }}
          />
          <h2
            className="font-oswald text-[28px] font-bold uppercase tracking-[3px] mb-2.5"
            style={{ color: '#FFFFFF' }}
          >
            Flag Football
          </h2>
          <p
            className="font-roboto text-[13px] tracking-[0.8px] leading-relaxed"
            style={{ color: 'rgba(255,255,255,.55)' }}
          >
            Fédération Française<br />de Football Américain
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div
        className="flex items-center justify-center border-l"
        style={{
          width: 440,
          background: T.bgSurf,
          borderColor: T.sbBorder,
          padding: '48px 52px',
        }}
      >
        <div className="w-full">
          <div className="mb-8">
            <h1
              className="font-oswald text-[28px] font-bold uppercase tracking-[1.5px]"
              style={{ color: T.sbLight ? '#111' : '#FFFFFF' }}
            >
              Connexion
            </h1>
            <div className="w-8 h-0.5 mt-2 rounded-sm" style={{ background: T.red }} />
            <p className="font-roboto text-[13px] mt-2.5" style={{ color: T.sbLight ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.55)' }}>
              Accédez à votre espace de gestion
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {[
              ['Adresse email', 'email', 'text', 'admin@fffa.fr'],
              ['Mot de passe', 'password', 'password', '••••••••'],
            ].map(([label, name, type, ph]) => (
              <label key={name} className="flex flex-col gap-1.5">
                <span
                  className="font-roboto font-semibold text-[11px] uppercase tracking-[0.8px]"
                  style={{ color: T.sbLight ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.55)' }}
                >
                  {label}
                </span>
                <input
                  type={type}
                  placeholder={ph}
                  onChange={(e) => (name === 'email' ? setEmail(e.target.value) : setPass(e.target.value))}
                  className="font-roboto text-[14px] rounded-[6px] border outline-none transition-colors duration-150"
                  style={{
                    padding: '12px 14px',
                    background: T.sbLight ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.05)',
                    borderColor: T.sbBorder,
                    color: T.sbLight ? '#111' : '#fff',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = T.red)}
                  onBlur={(e) => (e.target.style.borderColor = T.sbBorder)}
                />
              </label>
            ))}

            <button
              onClick={onLogin}
              className="mt-2.5 py-3.5 rounded-[6px] border-none font-oswald font-bold text-base uppercase tracking-[1.5px] cursor-pointer transition-opacity duration-150"
              style={{
                background: T.red,
                color: '#FFFFFF',
                boxShadow: `0 4px 20px rgba(232,0,29,.35)`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '.88')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Se connecter
            </button>
          </div>

          <div
            className="mt-6 text-center font-roboto text-[11px] tracking-wide"
            style={{ color: T.sbLight ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.35)' }}
          >
            © 2026 FFFA — Tous droits réservés
          </div>
        </div>
      </div>
    </div>
  )
}
