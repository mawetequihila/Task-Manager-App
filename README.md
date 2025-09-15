# Sistema de Gerenciamento de Tarefas (CRUD)

Um sistema completo de gerenciamento de tarefas desenvolvido com Node.js, Express, SQLite no backend e React.js no frontend. O sistema permite criar, editar, marcar como concluída e excluir tarefas através de uma interface web intuitiva e responsiva.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web para Node.js
- **SQLite** - Banco de dados relacional leve
- **CORS** - Middleware para permitir requisições cross-origin

### Frontend
- **React.js** - Biblioteca JavaScript para interfaces de usuário
- **Vite** - Build tool e servidor de desenvolvimento
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes de interface pré-construídos
- **Lucide React** - Ícones
- **Axios** - Cliente HTTP para requisições à API

## 📁 Estrutura do Projeto

```
crud-tarefas/
├── backend/
│   ├── routes/
│   │   └── tasks.js          # Rotas CRUD para tarefas
│   ├── server.js             # Servidor Express principal
│   ├── package.json          # Dependências do backend
│   └── database.sqlite       # Banco de dados SQLite (criado automaticamente)
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── App.jsx          # Componente principal da aplicação
│   │   ├── App.css          # Estilos da aplicação
│   │   └── main.jsx         # Ponto de entrada da aplicação
│   ├── index.html           # Template HTML
│   ├── package.json         # Dependências do frontend
│   └── vite.config.js       # Configuração do Vite
└── README.md                # Este arquivo
```

## 🛠️ Funcionalidades

### ✅ CRUD Completo
- **Criar** novas tarefas com título e descrição
- **Listar** todas as tarefas ordenadas por data de criação
- **Editar** tarefas existentes
- **Excluir** tarefas com confirmação
- **Marcar/Desmarcar** tarefas como concluídas

### 🎨 Interface de Usuário
- Design moderno e responsivo
- Formulários intuitivos para criação e edição
- Indicadores visuais de status (pendente/concluída)
- Estatísticas em tempo real
- Adaptação automática para dispositivos móveis

### 🔧 Recursos Técnicos
- API RESTful bem estruturada
- Validação de dados no backend
- Tratamento de erros
- Persistência em banco de dados SQLite
- CORS configurado para integração frontend-backend

## 📋 API Endpoints

### Tarefas
- `GET /api/tasks` - Listar todas as tarefas
- `GET /api/tasks/:id` - Buscar tarefa por ID
- `POST /api/tasks` - Criar nova tarefa
- `PUT /api/tasks/:id` - Atualizar tarefa
- `PATCH /api/tasks/:id/toggle` - Alternar status de conclusão
- `DELETE /api/tasks/:id` - Excluir tarefa

### Saúde da API
- `GET /api/health` - Verificar status da API

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou pnpm

### 1. Configurar e Executar o Backend

```bash
# Navegar para o diretório do backend
cd backend

# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Ou executar em modo de produção
npm start
```

O backend estará disponível em `http://localhost:5000`

### 2. Configurar e Executar o Frontend

```bash
# Navegar para o diretório do frontend
cd frontend

# Instalar dependências
pnpm install

# Executar servidor de desenvolvimento
pnpm run dev

# Para build de produção
pnpm run build
```

O frontend estará disponível em `http://localhost:5173`

## 🧪 Testando a Aplicação

1. **Acesse** `http://localhost:5173` no seu navegador
2. **Clique** em "Nova Tarefa" para criar uma tarefa
3. **Preencha** o título (obrigatório) e descrição (opcional)
4. **Clique** em "Criar" para salvar
5. **Use os botões** de ação para:
   - ✅ Marcar como concluída/pendente
   - ✏️ Editar a tarefa
   - 🗑️ Excluir a tarefa

## 🏗️ Arquitetura

### Backend (Node.js + Express)
- **Servidor Express** configurado com middleware CORS
- **Banco SQLite** com tabela de tarefas
- **Rotas modulares** organizadas em arquivos separados
- **Validação** de dados de entrada
- **Tratamento de erros** centralizado

### Frontend (React.js)
- **Componentes funcionais** com hooks
- **Estado local** gerenciado com useState
- **Efeitos** para carregamento de dados com useEffect
- **Requisições HTTP** com Axios
- **Interface responsiva** com Tailwind CSS

### Banco de Dados
```sql
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🎯 Destaques do Projeto

- **API RESTful** bem estruturada seguindo convenções HTTP
- **Persistência** em banco de dados SQLite
- **Arquitetura modular** com separação clara de responsabilidades
- **Frontend responsivo** que funciona em desktop e mobile
- **Validação** tanto no frontend quanto no backend
- **Tratamento de erros** robusto
- **Interface intuitiva** com feedback visual
- **Código limpo** e bem documentado

## 🔮 Possíveis Melhorias Futuras

- Autenticação e autorização de usuários
- Categorização de tarefas
- Filtros e busca
- Paginação para grandes volumes de dados
- Notificações push
- Sincronização offline
- Testes automatizados
- Deploy em produção

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e demonstração de habilidades técnicas.

---

**Desenvolvido com ❤️ usando Node.js, Express, SQLite, React.js e Tailwind CSS**

