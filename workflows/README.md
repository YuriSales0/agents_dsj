# N8N Workflows

JSONs importaveis no N8N (self-hosted ou cloud). Cada workflow implementa uma fase da operacao.

## Importar no N8N

1. Acesse N8N -> Workflows -> Import from file
2. Selecione o arquivo `.json`
3. Configure as credenciais (HTTP header auth, API keys) -- veja `.env.example`
4. Ative o workflow

## Workflows

### mineracao.json - Fase 1

- **Trigger:** Cron 6h
- **Fontes:** Meta Ad Library, Minea, Google Trends (paralelo)
- **Processamento:** Merge -> Claude API (viability score) -> Filtro score >= 65
- **Saida:** Webhook para `POST /api/webhooks/mining` do backend, que notifica o Head geral no dashboard

### hipotese.json - Fase 2

- **Trigger:** Webhook (`/webhook/hipotese-start`) a partir da aprovacao manual do shortlist de mineracao
- **Cadeia:**
  1. Agente 2.1 (proposta de valor) -> Gate HM
  2. Agentes 2.2 (pagina vitrine + checkout em paralelo) + 2.3 (precificacao) -> Gate HO
  3. Agente 2.4 (funil) -> Agente 2.5 (coerencia)
  4. Se score < 80, loop de volta para coerencia (auto-correcao)
  5. Publicar em Shopify

### teste.json - Fase 3

- **Trigger duplo:**
  - Webhook `/webhook/teste-start` (disparo inicial apos Gate da Loja 100% aprovado)
  - Cron 6h (diagnostico periodico)
- **Bloco de disparo (webhook):**
  1. Valida `GET /api/store-gate/check` -- se qualquer item false, aborta
  2. Agente 3.1 (criativos) -> Gate HM
  3. Meta API: criar campanha -> ad sets -> ads
- **Bloco de diagnostico (cron 6h):**
  1. Busca KPIs consolidados no backend
  2. Agente 3.3 (diagnostico) retorna decisao
  3. Switch: ESCALAR | TESTAR_MAIS | DESESCALAR | PARAR
  4. Salva decisao em `decisions`

## Convencoes

- Todas as credenciais usam variaveis de ambiente do N8N (`$env.CLAUDE_API_KEY`, etc.)
- O backend expose webhooks em `/api/webhooks/*` para receber callbacks
- O sistema de aprovacao usa Wait nodes resumidos via webhook callback do backend
- Workflows sao criados com `active: false` por seguranca -- ativar manualmente
