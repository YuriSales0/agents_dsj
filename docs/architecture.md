# Arquitetura - agents_dsj

## Componentes

```
+-------------------+        +-------------------+
|   Fontes externas | -----> |      N8N          |
| (Meta, MSync, etc)|        | (orquestracao)    |
+-------------------+        +-------------------+
                                      |
                          chama Claude API |  webhooks/HTTP
                                      v
                             +--------------------+
                             |   Backend Fastify  |
                             |   (REST + auth)    |
                             +--------------------+
                             |        |         |
                        cliente pg   regras   P&L
                             |        |         |
                             v        v         v
                             +--------------------+
                             |   PostgreSQL 16    |
                             |  decisions, rules, |
                             |  approval_queue,   |
                             |  store_gate        |
                             +--------------------+
                                      ^
                                      |  REST
                             +--------------------+
                             |  React Dashboard   |
                             |  (5 paginas)       |
                             +--------------------+
```

## Fluxo principal

1. **Fase 1 - Mineracao (`workflows/mineracao.json`)**
   - Cron 6h dispara hunter + tendencias -> Claude viability -> filtro -> webhook dashboard
   - Head geral aprova shortlist -> dispara hipotese

2. **Fase 2 - Hipotese (`workflows/hipotese.json`)**
   - Cada agente (2.1 -> 2.5) roda em sequencia
   - Cada gate humano cria item em `approval_queue`
   - Coerencia tenta auto-correcao se score < 80
   - Ao fim publica em Shopify (duas lojas)

3. **Gate da Loja (bloqueante)**
   - 13 items em `store_gate` (categorias: ui_ux, compliance, config, final)
   - `GET /api/store-gate/check` retorna `all_approved: false` se qualquer pendencia
   - Marketing so inicia quando todos true

4. **Fase 3 - Teste (`workflows/teste.json`)**
   - Webhook inicial valida gate -> gera criativos -> gate HM -> Meta API
   - Cron 6h paralelo: busca KPIs -> Claude diagnostico -> Switch acao

## Fluxo de aprendizado

1. AI sugere via agente -> humano decide via `approval_queue`
2. Se `agreed=false`, `reason` obrigatorio -> `decisions.reason` preenchido
3. `decision.service.extractLearnedRule` insere em `rules` com `source=learned`
4. Head geral valida regra aprendida (`approved_by`)
5. Regra passa a ser referenciada em `diagnostico` via `{{regras_ativas_json}}`
6. Com 20+ decisoes no mesmo padrao -> detector reporta
7. Com 50+ consistentes -> permite `auto_approved=true`

## Matriz de responsabilidade

| Decisao | AI | HG | HO | HM | DS | CP |
|---------|:--:|:--:|:--:|:--:|:--:|:--:|
| Shortlist mineracao | propoe | aprova | | | | |
| Proposta valor | gera | | | aprova | | |
| Pagina produto (estrutura) | gera | | aprova | | executa | |
| Visual pagina | | | | aprova | executa | |
| Precificacao | calcula | | aprova | | | |
| Funil | gera | | | aprova | | |
| FAQ / garantia | gera | | | | | aprova |
| Gate final loja | | aprova | | | | |
| Criativos (ads) | gera | | | aprova | | |
| Budget diario | sugere | | | aprova | | |
| Escala de winner | sugere | | | aprova | | |
| Desescalada | sugere | aprova (se > limite) | | aprova | | |
