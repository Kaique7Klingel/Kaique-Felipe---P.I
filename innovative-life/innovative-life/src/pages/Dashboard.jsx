import { StatCard, StatusBadge } from '../components/UI'

export default function Dashboard() {
  return (
    <div>
      <div className="hero">
        <div className="hero-bg">🌿</div>
        <h1>Bem-vindo ao Innovative Life</h1>
        <p>Plataforma inteligente de saúde preventiva para cidades inteligentes</p>
        <div className="flex gap-3 mt-3">
          <span className="pill">🏙️ Cidade Conectada</span>
          <span className="pill">🔒 LGPD Conforme</span>
          <span className="pill">📱 Responsivo</span>
        </div>
      </div>

      <div className="grid4 mb-3">
        <StatCard label="Usuários Ativos"    value="1.284" sub="+12% este mês"             color="green"  icon="👥" />
        <StatCard label="Consultas Agendadas" value="342"  sub="Este mês"                  color="blue"   icon="📅" />
        <StatCard label="Treinos Gerados"     value="876"  sub="Personalizados"             color="yellow" icon="💪" />
        <StatCard label="Profissionais"       value="64"   sub="Nutricionistas + Ed. Física" color="red"  icon="🩺" />
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">📊 Atividade Recente</div>
          <table className="table">
            <thead>
              <tr><th>Usuário</th><th>Ação</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>Ana Souza</td>      <td>Agendou consulta</td>            <td><StatusBadge status="Confirmado" /></td></tr>
              <tr><td>Marcos Pereira</td> <td>Treino concluído</td>            <td><StatusBadge status="Ativo" /></td></tr>
              <tr><td>Julia Nunes</td>    <td>Plano alimentar atualizado</td>  <td><StatusBadge status="Pendente" /></td></tr>
              <tr><td>Carlos Lima</td>    <td>Novo cliente aceito</td>         <td><StatusBadge status="Confirmado" /></td></tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">🏆 Metas da Semana</div>
          {[
            { label: 'Usuários com meta atingida',   v: 68 },
            { label: 'Planos alimentares seguidos',  v: 54 },
            { label: 'Treinos completados',          v: 82 },
          ].map(item => (
            <div key={item.label} className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-sm">{item.label}</span>
                <span className="text-sm font-bold">{item.v}%</span>
              </div>
              <div className="progress">
                <div
                  className="progress-bar"
                  style={{
                    width: item.v + '%',
                    background: item.v > 75 ? 'var(--accent)' : item.v > 50 ? 'var(--accent3)' : 'var(--accent2)',
                  }}
                />
              </div>
            </div>
          ))}
          <div className="divider" />
          <div className="text-sm text-muted">Dados compilados automaticamente pela plataforma.</div>
        </div>
      </div>
    </div>
  )
}
