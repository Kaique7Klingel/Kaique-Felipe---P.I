import { useState } from 'react'
import { users, appointments } from '../data'
import { StatusBadge } from '../components/UI'

export default function Agendamentos({ toast }) {
  const [form, setForm] = useState({ user: '', pro: '', tipo: 'Nutrição', data: '', hora: '' })

  const submit = () => {
    if (!form.data || !form.hora) { toast('Informe data e hora!'); return }
    toast(`📅 Consulta agendada para ${form.data} às ${form.hora}!`)
    setForm({ user: '', pro: '', tipo: 'Nutrição', data: '', hora: '' })
  }

  return (
    <div>
      <div className="font-head font-bold mb-3" style={{ fontSize: '1.1rem' }}>Agendamento de Consultas (RF07)</div>

      <div className="grid2 mb-3">
        <div className="card">
          <div className="card-title">📅 Novo Agendamento</div>

          <div className="form-group">
            <label className="form-label">Paciente</label>
            <select className="form-select" value={form.user} onChange={e => setForm({ ...form, user: e.target.value })}>
              <option value="">Selecionar...</option>
              {users.filter(u => u.type === 'Cidadão').map(u => <option key={u.id}>{u.name}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Profissional</label>
            <select className="form-select" value={form.pro} onChange={e => setForm({ ...form, pro: e.target.value })}>
              <option value="">Selecionar...</option>
              {users.filter(u => u.type !== 'Cidadão' && u.type !== 'Administrador').map(u => <option key={u.id}>{u.name}</option>)}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Data</label>
              <input className="form-input" type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Hora</label>
              <input className="form-input" type="time" value={form.hora} onChange={e => setForm({ ...form, hora: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tipo</label>
            <select className="form-select" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
              <option>Nutrição</option><option>Treino</option><option>Avaliação física</option>
            </select>
          </div>

          <button className="btn btn-primary w-full" onClick={submit}>Agendar Consulta</button>
        </div>

        <div className="card">
          <div className="card-title">📋 Próximas Consultas</div>
          {appointments.map(a => (
            <div key={a.id} style={{ background: 'var(--bg)', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm">{a.user}</div>
                  <div className="text-muted" style={{ fontSize: '.75rem' }}>com {a.pro} · {a.type}</div>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div className="flex gap-2 mt-1">
                <span className="badge blue">📆 {a.date}</span>
                <span className="badge green">🕐 {a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
