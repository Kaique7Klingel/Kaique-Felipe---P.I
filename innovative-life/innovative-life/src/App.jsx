import { useState } from 'react'
import './index.css'

import Login          from './pages/Login'
import Dashboard      from './pages/Dashboard'
import Usuarios       from './pages/Usuarios'
import Treinos        from './pages/Treinos'
import PlanoAlimentar from './pages/PlanoAlimentar'
import Agendamentos   from './pages/Agendamentos'
import Mapa           from './pages/Mapa'

const PAGES = [
  { id: 'dashboard', label: 'Dashboard',      icon: '📊' },
  { id: 'usuarios',  label: 'Usuários',        icon: '👥' },
  { id: 'treinos',   label: 'Treinos',         icon: '💪' },
  { id: 'alimentar', label: 'Plano Alimentar', icon: '🥗' },
  { id: 'agenda',    label: 'Agendamentos',    icon: '📅' },
  { id: 'mapa',      label: 'Mapa de Espaços', icon: '🗺️' },
]

const TITLES = {
  dashboard: 'Dashboard',
  usuarios:  'Gestão de Usuários',
  treinos:   'Treinos',
  alimentar: 'Plano Alimentar',
  agenda:    'Agendamentos',
  mapa:      'Mapa',
}

export default function App() {
  const [loggedIn,  setLoggedIn]  = useState(false)
  const [userType,  setUserType]  = useState('Cidadão')
  const [page,      setPage]      = useState('dashboard')
  const [toasts,    setToasts]    = useState([])

  const toast = (msg) => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000)
  }

  if (!loggedIn) {
    return <Login onLogin={type => { setUserType(type); setLoggedIn(true) }} />
  }

  return (
    <>
      <div className="app">
        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="logo">INNOVATIVE <span>LIFE</span></div>

          <div className="nav-group">
            <div className="nav-label">Menu</div>
            {PAGES.map(p => (
              <div
                key={p.id}
                className={`nav-item ${page === p.id ? 'active' : ''}`}
                onClick={() => setPage(p.id)}
              >
                <span className="icon">{p.icon}</span>
                {p.label}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', padding: '0 24px' }}>
            <div style={{
              background: 'rgba(0,229,195,.07)',
              border: '1px solid rgba(0,229,195,.15)',
              borderRadius: '10px', padding: '12px',
            }}>
              <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginBottom: 4 }}>Logado como</div>
              <div style={{ fontSize: '.85rem', fontWeight: 600 }}>{userType}</div>
              <div className="divider" style={{ margin: '8px 0' }} />
              <button className="btn btn-danger btn-sm w-full" onClick={() => setLoggedIn(false)}>
                Sair
              </button>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{TITLES[page]}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="badge green" style={{ fontSize: '.7rem' }}>🟢 Sistema Online</span>
              <div className="avatar">{userType[0]}</div>
            </div>
          </div>

          <div className="content">
            {page === 'dashboard' && <Dashboard />}
            {page === 'usuarios'  && <Usuarios       toast={toast} />}
            {page === 'treinos'   && <Treinos         toast={toast} />}
            {page === 'alimentar' && <PlanoAlimentar  toast={toast} />}
            {page === 'agenda'    && <Agendamentos    toast={toast} />}
            {page === 'mapa'      && <Mapa            toast={toast} />}
          </div>
        </div>
      </div>

      {/* ── Toasts ── */}
      <div className="toast-area">
        {toasts.map(t => (
          <div key={t.id} className="toast">{t.msg}</div>
        ))}
      </div>
    </>
  )
}
