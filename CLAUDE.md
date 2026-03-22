# Regras de Desenvolvimento - Marketplace CRUD

## Stack do Projeto
- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend:** FastAPI + SQLAlchemy + Alembic
- **Banco:** PostgreSQL 16
- **Infra:** Docker Compose

## Commits
- Fazer commit a cada mudança significativa (nova feature, fix, refactor)
- Mensagens de commit em portugues, curtas e descritivas
- Formato: `tipo: descricao` (ex: `feat: adiciona crud de produtos`, `fix: corrige filtro de preco`)
- Tipos: `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`
- Nunca commitar arquivos sensíveis (.env, credenciais, secrets)
- Nunca commitar node_modules, __pycache__, .next, uploads de usuários

## Padrões de Código

### Python (Backend)
- Seguir PEP 8
- Type hints em todas as funções
- Docstrings não são necessárias para funções auto-explicativas
- Usar async/await nos endpoints FastAPI
- Schemas Pydantic para validação de entrada/saída
- Separar responsabilidades: routers -> services -> models

### TypeScript (Frontend)
- Strict mode habilitado
- Interfaces/types definidos em `src/types/`
- Componentes funcionais com hooks
- Nomes de componentes em PascalCase
- Funções e variáveis em camelCase
- Evitar `any` — tipar tudo

## Estrutura de Pastas
- Backend: `backend/app/` com subpastas `models/`, `schemas/`, `routers/`, `services/`
- Frontend: `frontend/src/` com subpastas `app/`, `components/`, `lib/`, `types/`

## Docker
- Sempre testar com `docker compose up --build` após mudanças na infra
- Variáveis de ambiente no `docker-compose.yml` e `.env`

## Boas Práticas
- Não over-engineer — manter soluções simples e diretas
- Não adicionar dependências desnecessárias
- Tratar erros nas bordas do sistema (input do usuário, chamadas de API)
- CORS configurado para permitir comunicação frontend <-> backend
- Validar dados no backend com Pydantic, não confiar apenas no frontend
