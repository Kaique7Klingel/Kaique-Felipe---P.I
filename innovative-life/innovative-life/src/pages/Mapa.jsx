import { useState } from 'react'
import { gyms } from '../data'

export default function Mapa({ toast }) {
  const [hover, setHover] = useState(null)

  return (
    <div>
      <div className="font-head font-bold mb-3" style={{ fontSize: '1.1rem' }}>Mapa de Academias e Espaços Públicos (RF08)</div>

      <div className="card mb-3">
        <div className="card-title">🗺️ Mapa Interativo da Cidade</div>
        <div className="flex gap-3 mb-3">
          <span className="badge green">🏋️ Academia</span>
          <span className="badge yellow">🌳 Parque / Espaço Público</span>
        </div>
        <div className="map-container">
          <div className="map-grid" />
          <div style={{ color: 'var(--muted)', fontSize: '.85rem', zIndex: 1 }}>
            {hover ? (
              <div style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '10px 16px', textAlign: 'center',
              }}>
                <div className="font-bold">{hover.name}</div>
                <div className="text-muted text-sm">{hover.type === 'gym' ? '🏋️ Academia' : '🌳 Espaço público'}</div>
              </div>
            ) : 'Passe o mouse nos pontos'}
          </div>
          {gyms.map((g, i) => (
            <div
              key={i}
              className={`map-pin ${g.type}`}
              style={{ top: g.top, left: g.left }}
              onMouseEnter={() => setHover(g)}
              onMouseLeave={() => setHover(null)}
              onClick={() => toast(`📍 ${g.name} selecionado!`)}
            />
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">📍 Locais Cadastrados</div>
        <table className="table">
          <thead><tr><th>Local</th><th>Tipo</th><th>Ações</th></tr></thead>
          <tbody>
            {gyms.map((g, i) => (
              <tr key={i}>
                <td><strong>{g.name}</strong></td>
                <td>{g.type === 'gym'
                  ? <span className="badge green">Academia</span>
                  : <span className="badge yellow">Espaço Público</span>}
                </td>
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => toast(`ℹ️ Detalhes: ${g.name}`)}>
                    Ver detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
