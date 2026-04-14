# agents_dsj - Operacao AI-First E-Commerce

Sistema de operacao AI-first para e-commerce com equipe enxuta (7-8 pessoas) + agentes AI coordenados via N8N e Claude API.

## Stack

- **Backend:** Node.js 22 + TypeScript 5 + Fastify
- **Frontend:** React 18 + Vite + Tailwind CSS
- **Database:** PostgreSQL 16
- **Orquestracao:** N8N (workflows como JSON)
- **AI:** Claude API (Opus 4.6 / Sonnet 4.6)
- **Integracoes:** Meta Marketing API, Shopify Admin API, MSync API

## Convencoes

- **Idioma:** Portugues (PT-BR) para dominio de negocio, prompts de agente, labels da UI. Ingles para identificadores de codigo e comentarios tecnicos.
- **Modulos:** ESM (type: "module")
- **TypeScript:** strict mode, ES2022 target
- **Formatacao:** Prettier (singleQuote, trailingComma all, semi)

## Estrutura do Monorepo

```
agents_dsj/
  database/      # Migrations, seeds, schema types
  backend/       # Fastify API server
  dashboard/     # React + Tailwind dashboard
  prompts/       # Templates Markdown dos agentes (Handlebars-style)
  workflows/     # N8N workflow JSONs
  docs/          # SPEC.md, OpenAPI, architecture
```

Gerenciado via npm workspaces.

## Agentes

### Fase 1: Mineracao
- **1.1 Hunter de Ads** (automatico, cron 6h): Meta Ad Library, TikTok, Minea, PiPiAds
- **1.2 Tendencias** (automatico, cron 6h): Google Trends, TikTok, Amazon, AliExpress
- **1.3 Viabilidade** (automatico): Margem, fornecedor, saturacao, legal

### Fase 2: Hipotese
- **2.1 Proposta de Valor**: 3 angulos distintos
- **2.2 Pagina de Produto**: Versoes vitrine e checkout
- **2.3 Precificacao**: Margem, ancora, break-even
- **2.4 Funil**: Pre-sell, order bump, upsell, emails
- **2.5 Coerencia**: Score 0-100 e auto-correcao

### Fase 3: Teste
- **3.1 Criativos**: 15 variacoes por angulo aprovado
- **3.2 Disparo Meta**: Via Meta Marketing API
- **3.3 Diagnostico** (cron 6h): Decisao escalar/testar/desescalar/parar

## Perfis (roles)

| Codigo | Nome | Aprovacoes |
|--------|------|-----------|
| HG | Head geral | Lancamento, budget alto, marca nova, permissoes |
| HO | Head operacoes | Homepage, precificacao, frete, checkout, compliance |
| HM | Head marketing | Proposta de valor, TODO visual, criativos, budget ads |
| DS | Designer | Executa visual (nao aprova) |
| CP | Coord. pos-venda/RH | Devolucao, FAQ, garantia, scripts |

## Gate da Loja (bloqueante)

Antes de qualquer gasto em marketing, os 13 items em `store_gate` devem estar `approved=true`. Ver `database/seeds/002_store_gate.sql`.

## Como rodar

```bash
# 1. Levantar Postgres
docker compose up -d

# 2. Instalar dependencias (workspaces)
npm install

# 3. Rodar migrations + seeds
npm run db:migrate
npm run db:seed

# 4. Dev servers
npm run dev:backend    # porta 3001
npm run dev:dashboard  # porta 3000
```

## Banco de Decisoes

Toda decisao AI + humano registrada em `decisions`. Se humano discorda, `reason` e obrigatorio. Com 20+ decisoes no mesmo padrao, AI detecta e cria `rules` com `source=learned`. Com 50+ decisoes consistentes, pode pedir `auto_approved=true`.
