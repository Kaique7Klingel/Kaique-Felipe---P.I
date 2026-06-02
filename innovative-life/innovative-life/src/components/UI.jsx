export function StatCard({ label, value, sub, color, icon }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
      <div className="stat-icon">{icon}</div>
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = { Ativo: 'green', Inativo: 'red', Confirmado: 'green', Pendente: 'yellow' }
  return <span className={`badge ${map[status] || 'blue'}`}>{status}</span>
}
