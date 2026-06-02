import { users, meals } from '../data'

export default function PlanoAlimentar({ toast }) {
  return (
    <div>
      <div className="font-head font-bold mb-3" style={{ fontSize: '1.1rem' }}>Planos Alimentares (RF06)</div>

      <div className="grid2 mb-3">
        <div className="card">
          <div className="card-title">🥗 Configurar Plano</div>
          <div className="form-group">
            <label className="form-label">Paciente</label>
            <select className="form-select">
              {users.filter(u => u.type === 'Cidadão').map(u => <option key={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Meta calórica (kcal)</label>
              <input className="form-input" defaultValue="1800" type="number" />
            </div>
            <div className="form-group">
              <label className="form-label">Restrições</label>
              <select className="form-select">
                <option>Nenhuma</option><option>Lactose</option><option>Glúten</option><option>Vegano</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary w-full mt-1" onClick={() => toast('🥦 Plano alimentar criado!')}>
            Criar Plano
          </button>
        </div>

        <div className="card">
          <div className="card-title">📊 Resumo Nutricional</div>
          {[
            { label: 'Proteínas',     v: 142, max: 180, color: 'var(--accent)' },
            { label: 'Carboidratos',  v: 210, max: 280, color: 'var(--accent3)' },
            { label: 'Gorduras',      v: 58,  max: 80,  color: 'var(--accent2)' },
          ].map(item => (
            <div key={item.label} className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-sm">{item.label}</span>
                <span className="text-sm text-muted">{item.v}g / {item.max}g</span>
              </div>
              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: Math.round(item.v / item.max * 100) + '%', background: item.color }}
                />
              </div>
            </div>
          ))}
          <div className="divider" />
          <div className="flex justify-between">
            <span className="text-sm text-muted">Total calórico hoje</span>
            <span className="font-bold" style={{ color: 'var(--accent)' }}>1.800 kcal</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">🍽️ Refeições do Dia</div>
        <table className="table">
          <thead><tr><th>Refeição</th><th>Alimentos</th><th>Kcal</th><th>Proteína</th></tr></thead>
          <tbody>
            {meals.map((m, i) => (
              <tr key={i}>
                <td><strong>{m.meal}</strong></td>
                <td className="text-muted text-sm">{m.foods}</td>
                <td><span className="badge yellow">{m.kcal} kcal</span></td>
                <td><span className="badge green">{m.protein}g</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
