# Especificacao Completa: Operacao AI-First E-Commerce

> Documento de especificacao que guia a implementacao. Fonte autoritativa para schemas SQL, prompts e estruturas.

## 1. Estrutura Organizacional

### Equipe AI-first: 7-8 pessoas + agentes AI

| Codigo | Nome | Aprovacoes principais |
|--------|------|-----------------------|
| HG | Head geral | Lancamento de produto, budget acima do limite, marca nova, parcerias, alteracao de permissoes |
| HO | Head operacoes | Homepage, proposta da store/marca, pagina de produto, precificacao, frete, checkout, compliance |
| HM | Head marketing | Proposta de valor, criativos, visual da homepage/pagina/anuncios, identidade visual, lancamento de campanha, budget diario, escala de winner, sequencias de email, copy |
| DS | Designer | Executa visual (nao aprova) |
| CP | Coord. pos-venda / RH | Devolucao, FAQ, garantia, scripts de atendimento |

**REGRA:** todo visual vai pro Head marketing para aprovacao, nao pro designer.

## 2. As 3 Fases de Operacao

### Fase 1 - Mineracao
- **1.1 Hunter de Ads** (cron 6h): Meta Ad Library, TikTok, Minea, PiPiAds
- **1.2 Tendencias** (cron 6h): Google Trends, TikTok trending, Amazon, AliExpress
- **1.3 Viabilidade** (auto): margem, fornecedor, saturacao, restricoes legais
- **Input manual:** Head geral pode indicar produto com flag `priority: true`
- **Gate humano:** Head geral aprova shortlist

### Fase 2 - Hipotese
- **2.1 Proposta de Valor** (Head mkt aprova angulo) -- `prompts/proposta-valor.md`
- **2.2 Pagina de Produto** vitrine + checkout (HO -> DS -> HM -> CP -> HO) -- `prompts/pagina-produto.md`
- **2.3 Precificacao** (HO aprova) -- `prompts/precificacao.md`
- **2.4 Funil** loja checkout (HM aprova) -- `prompts/funil.md`
- **2.5 Coerencia** (automatico, auto-correcao se score<80) -- `prompts/coerencia.md`

### Gate da Loja (BLOQUEANTE)
Antes de qualquer gasto em marketing, todos os 13 items em `store_gate` devem estar `approved=true`:
- **ui_ux:** homepage, store_prop, visual_id, product_page, visual_page
- **compliance:** compliance, return_policy, faq, warranty
- **config:** shipping, checkout, gateway
- **final:** product_launch

### Fase 3 - Teste
- **3.1 Criativos** 15 variacoes por angulo (HM aprova cada) -- `prompts/criativos.md`
- **3.2 Disparo Meta** via Meta Marketing API
- **3.3 Diagnostico** cron 6h + manual (escalar/testar/desescalar/parar) -- `prompts/diagnostico.md`

## 3. Agente Financeiro

### P&L por produto
```
Receita bruta
(-) Custo produto
(-) Frete fornecedor -> empresa
(-) Frete empresa -> cliente
(-) Taxa gateway
(-) Gasto em ads (Meta)
(-) Reembolsos
(-) Chargebacks
(-) Embalagem
(-) Taxa plataforma (Shopify)
= LUCRO LIQUIDO
= MARGEM LIQUIDA %
```

### KPIs
CPA, ROAS, Ticket medio, Markup, Break-even CPA, CAC/LTV, Chargeback rate, Refund rate.

### Gatilhos de desescalada
Ver `database/seeds/001_rules.sql`. 7 regras iniciais.

## 4. Banco de Decisoes

Ver `database/migrations/001_initial_schema.sql`.

Tabelas: `decisions`, `rules`, `approval_queue`, `store_gate`.

### Fluxo de aprendizado
1. AI sugere -> humano decide (fila)
2. Discordancia -> `reason` obrigatorio
3. Extrai regra em `rules` com `source='learned'`
4. Head geral valida -> `approved_by`
5. Regra usada em proximas sugestoes
6. `outcome` preenchido 48h depois
7. 20+ mesmo padrao -> AI reporta
8. 50+ consistentes -> pode pedir `auto_approved=true`

## 5. Integracao MSync

Ver `docs/api/mcsync-openapi.yaml`.

**Prioridade 1 (leitura):** GET orders, chargebacks, tracking, refunds, products.
**Webhooks:** on-order, on-chargeback, on-refund.
**Prioridade 2 (escrita, gate humano):** import produto, update page, cart config, anti-chargeback.

## 6. Roadmap

- Sem 1-2: Fundacao (schema, estrutura, prompts, workflows, backend/dashboard scaffold) <- ATUAL
- Sem 3-4: Implementar mineracao + viabilidade end-to-end
- Sem 5-6: Implementar hipotese + Shopify
- Sem 7-8: Implementar teste + Meta
- Sem 9-10: Financeiro + gatilhos
- Sem 11-12: Dashboard completo + aprendizado + docs
