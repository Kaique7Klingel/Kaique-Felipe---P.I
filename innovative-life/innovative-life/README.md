# 🌿 Innovative Life

Plataforma inteligente de saúde preventiva para cidades inteligentes.

## 🚀 Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior
- npm (já vem com o Node)

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/innovative-life.git
cd innovative-life

# 2. Instale as dependências
npm install

# 3. Rode o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### Build para produção

```bash
npm run build
npm run preview
```

---

## 📁 Estrutura do projeto

```
innovative-life/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── UI.jsx          # Componentes reutilizáveis (StatCard, StatusBadge)
│   ├── pages/
│   │   ├── Login.jsx       # RF04 – Autenticação
│   │   ├── Dashboard.jsx   # Painel principal
│   │   ├── Usuarios.jsx    # RF01/02/03 – Cadastro de usuários
│   │   ├── Treinos.jsx     # RF05 – Recomendação de treinos
│   │   ├── PlanoAlimentar.jsx  # RF06 – Planos alimentares
│   │   ├── Agendamentos.jsx    # RF07 – Agendamento de consultas
│   │   └── Mapa.jsx            # RF08 – Mapa de academias/espaços
│   ├── data.js             # Dados de exemplo (mock)
│   ├── index.css           # Estilos globais
│   ├── App.jsx             # Shell principal + navegação
│   └── main.jsx            # Entry point React
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

---

## ✅ Requisitos implementados

| Código | Descrição |
|--------|-----------|
| RF01   | Cadastro de usuários (cidadãos) |
| RF02   | Cadastro de nutricionistas |
| RF03   | Cadastro de professores de educação física |
| RF04   | Autenticação por login e senha |
| RF05   | Recomendação de treinos personalizados |
| RF06   | Recomendação de planos alimentares |
| RF07   | Agendamento de consultas |
| RF08   | Mapa com academias e espaços públicos |
| RNF01  | Interface responsiva (desktop e mobile) |
| RNF02  | Estrutura preparada para conformidade com LGPD |
| RNF03  | Interface intuitiva e acessível |

---

## 🛠️ Tecnologias

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- CSS puro com variáveis (sem frameworks externos)
- Fontes: Syne + DM Sans (Google Fonts)
