# StudyFlow — Plataforma Web de Organização Acadêmica e Produtividade Estudantil

**StudyFlow** é uma aplicação web moderna, responsiva e funcional desenvolvida com **ReactJS + Vite**, projetada para ajudar estudantes a gerenciar suas tarefas acadêmicas, metas e produtividade de forma intuitiva e profissional.

## 📋 Visão Geral

StudyFlow é uma solução web SaaS moderna que resolve os principais desafios enfrentados por estudantes na organização de suas rotinas acadêmicas. A plataforma oferece um conjunto completo de ferramentas para gerenciamento de tarefas, acompanhamento de metas, organização de matérias e técnicas de produtividade como Pomodoro.

### Principais Características

- **Dashboard Inteligente**: Resumo visual de produtividade com estatísticas em tempo real
- **Gerenciamento de Tarefas**: CRUD completo com prioridades, prazos e categorização por matéria
- **Organização de Matérias**: Crie e customize suas disciplinas com cores e ícones
- **Acompanhamento de Metas**: Defina metas acadêmicas e pessoais com rastreamento de progresso
- **Calendário Interativo**: Visualize tarefas por data com indicadores de prioridade
- **Pomodoro Timer**: Técnica de gerenciamento de tempo integrada com som
- **Modo Escuro**: Tema claro/escuro com persistência de preferência
- **Responsividade Total**: Funciona perfeitamente em desktop, tablet e mobile
- **Persistência Local**: Todos os dados são salvos em localStorage (sem necessidade de backend)

## 🏗️ Arquitetura e Stack Tecnológico

### Frontend Stack
- **React 19**: Framework JavaScript moderno com Hooks
- **Vite 7**: Build tool ultra-rápido
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **shadcn/ui**: Componentes UI acessíveis e customizáveis
- **Wouter**: Roteamento leve para SPA
- **Lucide React**: Ícones minimalistas

### Arquitetura de Pastas

```
client/src/
├── components/          # Componentes reutilizáveis
│   ├── Layout.tsx       # Layout principal com sidebar
│   ├── Navbar.tsx       # Barra de navegação
│   ├── Sidebar.tsx      # Menu lateral
│   ├── TaskCard.tsx     # Card de tarefa
│   ├── StatCard.tsx     # Card de estatística
│   └── ui/              # Componentes shadcn/ui
├── contexts/            # React Contexts para estado global
│   ├── ThemeContext.tsx # Gerenciamento de tema
│   ├── TaskContext.tsx  # Gerenciamento de tarefas
│   ├── SubjectContext.tsx # Gerenciamento de matérias
│   └── GoalContext.tsx  # Gerenciamento de metas
├── pages/               # Páginas da aplicação
│   ├── Dashboard.tsx    # Dashboard principal
│   ├── Tasks.tsx        # Página de tarefas
│   ├── Subjects.tsx     # Página de matérias
│   ├── Goals.tsx        # Página de metas
│   ├── Calendar.tsx     # Página de calendário
│   ├── Pomodoro.tsx     # Página de Pomodoro
│   ├── Settings.tsx     # Página de configurações
│   └── NotFound.tsx     # Página 404
├── lib/
│   ├── helpers.ts       # Funções utilitárias
│   └── utils.ts         # Utilitários do shadcn/ui
├── App.tsx              # Componente raiz com rotas
├── main.tsx             # Ponto de entrada
└── index.css            # Estilos globais e temas
```

## 🎨 Design e UI/UX

### Design Philosophy: Minimalismo Funcional

A interface foi projetada seguindo princípios de **Minimalismo Funcional com Gradientes Sutis**, inspirada em aplicações SaaS modernas como Linear, Notion e Trello.

### Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Primary | `#0066FF` | Botões, links, destaques |
| Success | `#10B981` | Tarefas concluídas, baixa prioridade |
| Warning | `#F59E0B` | Média prioridade |
| Destructive | `#EF4444` | Alta prioridade, ações destrutivas |
| Background | `#FFFFFF` | Fundo (light mode) |
| Foreground | `#1A1A2E` | Texto principal |

### Tipografia

- **Display/Titles**: Poppins Bold (títulos impactantes)
- **Headings**: Poppins SemiBold (seções)
- **Body**: Inter Regular (conteúdo legível)
- **Monospace**: JetBrains Mono (elementos técnicos)

## 🚀 Como Usar

### Instalação e Setup

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/studyflow.git
cd studyflow

# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview de produção
pnpm preview
```

O projeto estará disponível em `http://localhost:3000/`

### Funcionalidades Principais

#### 1. Dashboard
- Visualize estatísticas gerais (tarefas totais, pendentes, metas ativas)
- Acompanhe seu progresso geral com barra de conclusão
- Veja as próximas tarefas prioritárias
- Monitore metas ativas em progresso

#### 2. Tarefas
- **Criar**: Clique em "Nova Tarefa" para adicionar uma tarefa
- **Editar**: Clique no ícone de edição para modificar
- **Concluir**: Marque o checkbox para completar
- **Deletar**: Remova tarefas desnecessárias
- **Filtrar**: Por prioridade, matéria ou status

#### 3. Matérias
- Crie disciplinas com nomes customizados
- Escolha ícones e cores para cada matéria
- Visualize quantas tarefas cada matéria possui
- Organize suas tarefas por disciplina

#### 4. Metas
- Defina metas acadêmicas, pessoais ou de habilidades
- Acompanhe progresso com slider (0-100%)
- Marque metas como concluídas
- Visualize data alvo para cada meta

#### 5. Calendário
- Visualize tarefas por data em um calendário mensal
- Cores indicam prioridade das tarefas
- Navegue entre meses facilmente
- Veja quantas tarefas tem em cada dia

#### 6. Pomodoro
- Timer de trabalho (padrão 25 min) e pausa (padrão 5 min)
- Customize duração de trabalho e pausa
- Som de notificação ao fim de cada sessão
- Acompanhe quantas sessões você completou

#### 7. Configurações
- **Tema**: Alterne entre modo claro e escuro
- **Backup**: Exporte todos seus dados em JSON
- **Limpar Dados**: Remova todos os dados locais
- **Sobre**: Informações do projeto

## 💾 Persistência de Dados

Todos os dados são armazenados localmente no **localStorage** do navegador:

- `studyflow_tasks`: Armazena todas as tarefas
- `studyflow_subjects`: Armazena matérias
- `studyflow_goals`: Armazena metas

**Importante**: Os dados são específicos do navegador e dispositivo. Para fazer backup, use a função "Fazer Backup" nas configurações.

## 📱 Responsividade

A aplicação foi desenvolvida com **mobile-first approach** e é totalmente responsiva:

- **Mobile**: < 640px (otimizado para smartphones)
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px (experiência completa)

### Breakpoints Tailwind
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🌙 Tema Escuro

A aplicação suporta alternância entre tema claro e escuro:

- Clique no ícone de lua/sol na navbar
- Preferência é salva em localStorage
- Transições suaves entre temas
- Cores otimizadas para cada tema

## ♿ Acessibilidade

- Contraste adequado entre texto e fundo
- Navegação por teclado completa
- Labels semânticas em formulários
- Ícones com títulos descritivos
- Botões com estados visuais claros

## 🔒 Privacidade e Segurança

- **Sem servidor**: Todos os dados ficam no seu navegador
- **Sem rastreamento**: Nenhuma coleta de dados pessoais
- **Sem cookies**: Apenas localStorage para persistência
- **Open Source**: Código disponível para auditoria

## 📊 Estatísticas e Métricas

O Dashboard fornece insights importantes:

- **Tarefas Totais**: Número total de tarefas criadas
- **Tarefas Pendentes**: Quantas tarefas ainda faltam
- **Metas Ativas**: Metas em progresso
- **Matérias**: Total de disciplinas cadastradas
- **Progresso Geral**: Percentual de conclusão

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
pnpm dev       # Inicia servidor de desenvolvimento
pnpm build     # Build para produção
pnpm preview   # Preview do build
pnpm check     # Verifica tipos TypeScript
pnpm format    # Formata código com Prettier
```

### Adicionando Novas Funcionalidades

1. **Criar novo Context** (se necessário estado global):
   ```typescript
   // client/src/contexts/NovoContext.tsx
   import { createContext, useContext } from 'react';
   
   const NovoContext = createContext<...>(undefined);
   export const NovoProvider = ({ children }) => { ... };
   export const useNovo = () => useContext(NovoContext);
   ```

2. **Criar novo Componente**:
   ```typescript
   // client/src/components/NovoComponente.tsx
   export default function NovoComponente() { ... }
   ```

3. **Criar nova Página**:
   ```typescript
   // client/src/pages/NovaPage.tsx
   export default function NovaPage() { ... }
   ```

4. **Adicionar Rota** em `App.tsx`:
   ```typescript
   <Route path="/nova-page" component={NovaPage} />
   ```

## 🚀 Deploy

### Opção 1: Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Opção 2: Netlify

```bash
# Build
pnpm build

# Deploy pasta 'dist' no Netlify
```

### Opção 3: GitHub Pages

```bash
# Configurar em vite.config.ts
export default {
  base: '/studyflow/',
  // ...
}

# Build e deploy
pnpm build
```

## 📚 Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|------------|--------|----------|
| React | 19.2.1 | Framework UI |
| Vite | 7.1.7 | Build tool |
| TypeScript | 5.6.3 | Type safety |
| Tailwind CSS | 4.1.14 | Styling |
| shadcn/ui | Latest | Componentes UI |
| Wouter | 3.3.5 | Roteamento |
| Lucide React | 0.453.0 | Ícones |
| Framer Motion | 12.23.22 | Animações |

## 🎓 Aprendizados e Boas Práticas

Este projeto demonstra:

- ✅ Componentização reutilizável em React
- ✅ Gerenciamento de estado com Context API
- ✅ TypeScript para type-safety
- ✅ Tailwind CSS para styling eficiente
- ✅ Responsividade mobile-first
- ✅ Acessibilidade web (a11y)
- ✅ Clean code e organização modular
- ✅ Persistência de dados com localStorage
- ✅ Tema escuro/claro
- ✅ Deploy em produção

## 📝 Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e comerciais.

## 👤 Autor

Desenvolvido como projeto de conclusão de curso (TCC) para demonstrar competências em desenvolvimento frontend moderno com ReactJS e Vite.

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, abra uma issue no repositório.

---

**StudyFlow** — Organize seus estudos, maximize sua produtividade! 📚✨
