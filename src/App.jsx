import { useState } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import Sidebar from './components/Sidebar'
import TweaksPanel from './components/TweaksPanel'
import LoginView from './features/auth/LoginView'
import HomeView from './features/dashboard/HomeView'
import CompetitionsView from './features/competitions/CompetitionsView'
import TeamsView from './features/teams/TeamsView'
import RefereesView from './features/referees/RefereesView'
import StadiumsView from './features/stadiums/StadiumsView'
import SettingsView from './features/settings/SettingsView'

const VIEWS = {
  home:         HomeView,
  competitions: CompetitionsView,
  equipes:      TeamsView,
  arbitres:     RefereesView,
  stades:       StadiumsView,
  parametres:   SettingsView,
}

function AppInner() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [page, setPage] = useState('home')
  const [tweaksOpen, setTweaksOpen] = useState(false)

  if (!loggedIn) {
    return (
      <>
        <LoginView onLogin={() => setLoggedIn(true)} />
        <TweaksPanel open={tweaksOpen} onClose={() => setTweaksOpen(false)} />
        <button
          onClick={() => setTweaksOpen(true)}
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full border-none font-roboto font-bold text-sm cursor-pointer shadow-lg"
          style={{ background: '#E8001D', color: '#fff' }}
        >
          ✦ Tweaks
        </button>
      </>
    )
  }

  const View = VIEWS[page] ?? HomeView

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar active={page} onNav={setPage} onTweaks={() => setTweaksOpen((o) => !o)} />
        <main
          className="flex-1 overflow-auto"
          style={{
            padding: '28px 32px',
            background: 'var(--theme-bg)',
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(0,0,0,.015) 0%, transparent 50%)',
          }}
        >
          <View onNav={setPage} />
        </main>
      </div>
      <TweaksPanel open={tweaksOpen} onClose={() => setTweaksOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  )
}
