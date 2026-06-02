import { useState } from 'react'
import { users } from '../data'
import { StatusBadge } from '../components/UI'

export default function Usuarios({ toast }) {
  const [tab, setTab] = useState('listar')
  const [form, setForm] = useState({ nome: '', email: '', senha: '', tipo: 'Cidadão', objetivo: '' })

  const handleSubmit = () => {
    if (!form.nome || !form.email) { toast('Preencha nome e e-mail!'); return }
    toast(`✅ ${form.tipo} "${form.nome}" cadastrado com sucesso!`)
    setForm({ nome: '', email: '', senha: '', tipo: 'Cidadão', objetivo: '' })
    setTab('listar')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <div className="font-head font-bold" style={{ fontSize: '1.1rem' }}>Gestão de Usuários</div>
        <button className="btn btn-primary btn-sm" onClick={() => setTab('novo')}>+ Novo Cadastro</button>
      </div>

      <div className="tabs">
        {['listar', 'novo'].map(t => (
          <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'listar' ? '📋 Usuários' : '➕ Novo'}
          </div>
        ))}
      </div>

      {tab === 'listar' && (
        <div className="card">
          <table className="table">
            <thead>
              <tr><th>Nome</th><th>Tipo</th><th>E-mail</th><th>Status</th><th>IMC</th><th>Objetivo</th></tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong></td>
                  <td><span className="badge blue">{u.type}</span></td>
                  <td className="text-muted">{u.email}</td>
                  <td><StatusBadge status={u.status} /></td>
                  <td>{u.bmi ?? '—'}</td>
                  <td className="text-muted">{u.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'novo' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title">👤 Novo Cadastro</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Nome completo</label>
              <input className="form-input" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="João Silva" />
            </div>
            <div className="form-group">
              <label className="form-label">E-mail</label>
              <input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="joao@email.com" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Senha</label>
              <input className="form-input" type="password" value={form.senha} onChange={e => setForm({ ...form, senha: e.target.value })} placeholder="••••••••" />
            </div>
            <div className="form-group">
              <label className="form-label">Tipo de usuário</label>
              <select className="form-select" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                <option>Cidadão</option>
                <option>Nutricionista</option>
                <option>Prof. Ed. Física</option>
                <option>Administrador</option>
              </select>
            </div>
          </div>
          {form.tipo === 'Cidadão' && (
            <div className="form-group">
              <label className="form-label">Objetivo de saúde</label>
              <select className="form-select" value={form.objetivo} onChange={e => setForm({ ...form, objetivo: e.target.value })}>
                <option value="">Selecione...</option>
                <option>Perda de peso</option>
                <option>Hipertrofia</option>
                <option>Condicionamento físico</option>
                <option>Saúde geral</option>
              </select>
            </div>
          )}
          <div className="flex gap-3 mt-2">
            <button className="btn btn-primary" onClick={handleSubmit}>Cadastrar</button>
            <button className="btn btn-ghost" onClick={() => setTab('listar')}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )
}
