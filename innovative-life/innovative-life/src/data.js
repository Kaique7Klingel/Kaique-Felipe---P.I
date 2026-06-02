export const users = [
  { id: 1, name: 'Ana Souza',      type: 'Cidadão',          email: 'ana@email.com',    status: 'Ativo',   bmi: 23.4, goal: 'Perda de peso' },
  { id: 2, name: 'Carlos Lima',    type: 'Prof. Ed. Física', email: 'carlos@email.com', status: 'Ativo',   bmi: null, goal: '—' },
  { id: 3, name: 'Fernanda Rocha', type: 'Nutricionista',    email: 'fer@email.com',    status: 'Ativo',   bmi: null, goal: '—' },
  { id: 4, name: 'Marcos Pereira', type: 'Cidadão',          email: 'marcos@email.com', status: 'Inativo', bmi: 28.1, goal: 'Hipertrofia' },
  { id: 5, name: 'Julia Nunes',    type: 'Cidadão',          email: 'julia@email.com',  status: 'Ativo',   bmi: 21.7, goal: 'Condicionamento' },
]

export const appointments = [
  { id: 1, user: 'Ana Souza',      pro: 'Fernanda Rocha', type: 'Nutrição', date: '2025-06-05', time: '09:00', status: 'Confirmado' },
  { id: 2, user: 'Ana Souza',      pro: 'Carlos Lima',    type: 'Treino',   date: '2025-06-07', time: '07:30', status: 'Pendente' },
  { id: 3, user: 'Marcos Pereira', pro: 'Carlos Lima',    type: 'Treino',   date: '2025-06-10', time: '08:00', status: 'Confirmado' },
  { id: 4, user: 'Julia Nunes',    pro: 'Fernanda Rocha', type: 'Nutrição', date: '2025-06-12', time: '10:00', status: 'Pendente' },
]

export const workouts = [
  { name: 'Treino A – Força',   level: 'Intermediário', duration: '55 min', muscles: 'Peito, Tríceps',  progress: 70 },
  { name: 'Treino B – HIIT',    level: 'Avançado',      duration: '35 min', muscles: 'Full body',       progress: 45 },
  { name: 'Caminhada / Cardio', level: 'Iniciante',     duration: '40 min', muscles: 'Cardiovascular',  progress: 90 },
]

export const meals = [
  { meal: 'Café da manhã', foods: 'Aveia, banana, ovos mexidos',              kcal: 420, protein: 28 },
  { meal: 'Almoço',        foods: 'Frango grelhado, arroz integral, salada',  kcal: 680, protein: 52 },
  { meal: 'Lanche',        foods: 'Iogurte grego, castanhas',                 kcal: 210, protein: 18 },
  { meal: 'Jantar',        foods: 'Salmão, legumes no vapor',                 kcal: 490, protein: 44 },
]

export const gyms = [
  { name: 'SmartFit Centro',  type: 'gym',  top: '40%', left: '35%' },
  { name: 'Academia Pulse',   type: 'gym',  top: '62%', left: '55%' },
  { name: 'Parque Ecológico', type: 'park', top: '28%', left: '60%' },
  { name: 'Praça da Saúde',   type: 'park', top: '55%', left: '25%' },
  { name: 'CrossFit Urban',   type: 'gym',  top: '72%', left: '72%' },
]
