# agents_dsj

Operacao AI-First E-Commerce -- monorepo com backend Fastify, dashboard React, banco PostgreSQL, prompts de agente e workflows N8N.

Ver [CLAUDE.md](./CLAUDE.md) para convencoes e [docs/SPEC.md](./docs/SPEC.md) para a especificacao completa.

## Quick start

```bash
# 1. Levantar Postgres
docker compose up -d

# 2. Instalar dependencias (workspaces)
npm install

# 3. Copiar env vars
cp .env.example .env
# editar .env com credenciais

# 4. Rodar migrations + seeds
npm run db:migrate
npm run db:seed

# 5. Dev servers (em terminais separados)
npm run dev:backend    # http://localhost:3001 (docs em /docs)
npm run dev:dashboard  # http://localhost:3000
```

## Estrutura

```
database/    Migrations, seeds, schema types
backend/     Fastify API
dashboard/   React + Vite + Tailwind
prompts/     Templates Markdown dos 7 agentes
workflows/   3 JSONs N8N (mineracao, hipotese, teste)
docs/        SPEC.md, architecture.md, OpenAPI
```
