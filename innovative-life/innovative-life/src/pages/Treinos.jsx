import { useState } from 'react'
import { users, workouts } from '../data'

export default function Treinos({ toast }) {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <div className="font-head font-bold mb-3" style={{ fontSize: '1.1rem' }}>Recomendação de Treinos (RF05)</div>

      <div className="grid2 mb-3">
        <div className="card">
          <div className="card-title">⚙️ Gerar Treino Personalizado</div>
          <div className="form-group">
            <label className="form-label">Usuário</label>
            <select className="form-select">
              {users.filter(u => u.type === 'Cidadão').map(u => <option key={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Objetivo</label>
              <select className="form-select">
                <option>Perda de peso</option><option>Hipertrofia</option><option>Resistência</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Nível</label>
              <select className="form-select">
                <option>Iniciante</option><option>Intermediário</option><option>Avançado</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary w-full mt-1" onClick={() => toast('🏋️ Treino personalizado gerado!')}>
            Gerar Treino
          </button>
        </div>

        <div className="card">
          <div className="card-title">📈 Progresso Semanal</div>
          {workouts.map((w, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-bold">{w.name}</span>
                <span className="text-sm text-muted">{w.progress}%</span>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width: w.progress + '%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">📋 Treinos Disponíveis</div>
        <div className="grid3">
          {workouts.map((w, i) => (
            <div
              key={i}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{
                background: selected === i ? 'rgba(0,229,195,.08)' : 'var(--bg)',
                border: `1px solid ${selected === i ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: '10px', padding: '16px', cursor: 'pointer', transition: 'all .18s',
              }}
            >
              <div className="font-bold mb-1">{w.name}</div>
              <div className="text-sm text-muted mb-2">{w.muscles}</div>
              <div className="flex gap-2">
                <span className="badge green">⏱ {w.duration}</span>
                <span className="badge blue">{w.level}</span>
              </div>
              {selected === i && (
                <div className="mt-2">
                  <div className="divider" style={{ margin: '10px 0' }} />
                  <button
                    className="btn btn-primary btn-sm w-full"
                    onClick={() => toast(`✅ Treino "${w.name}" atribuído!`)}
                  >
                    Atribuir Treino
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
