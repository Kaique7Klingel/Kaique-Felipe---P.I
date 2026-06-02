import { useState } from 'react'

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', senha: '', tipo: 'Cidadão' })

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ width: 380 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🌿</div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>
            INNOVATIVE <span style={{ color: 'var(--text)' }}>LIFE</span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '.88rem', marginTop: 4 }}>
            Saúde preventiva para cidades inteligentes
          </div>
        </div>

        <div className="card">
          <div className="card-title">🔐 Acesso ao Sistema (RF04)</div>

          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input
              className="form-input"
              placeholder="seu@email.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Senha</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={form.senha}
              onChange={e => setForm({ ...form, senha: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Perfil de acesso</label>
            <select
              className="form-select"
              value={form.tipo}
              onChange={e => setForm({ ...form, tipo: e.target.value })}
            >
              <option>Cidadão</option>
              <option>Nutricionista</option>
              <option>Prof. Ed. Física</option>
              <option>Administrador</option>
            </select>
          </div>

          <button
            className="btn btn-primary w-full"
            style={{ marginTop: 4 }}
            onClick={() => onLogin(form.tipo)}
          >
            Entrar
          </button>

          <div className="divider" />
          <div className="text-sm text-muted" style={{ textAlign: 'center' }}>
            Não tem conta?{' '}
            <span style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => onLogin(form.tipo)}>
              Cadastre-se
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
