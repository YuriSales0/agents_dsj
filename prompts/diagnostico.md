# Agente 3.3 - Diagnostico

**Disparo:** cron 6h + check manual via dashboard.

**Variaveis esperadas:**
- `{{horas}}` - janela de analise em horas
- `{{metricas_meta_json}}` - dados de Meta Ads
- `{{qtd_pedidos}}`, `{{receita}}`, `{{conv_vitrine}}`, `{{conv_checkout}}`, `{{add_to_cart}}`, `{{abandono}}`, `{{ticket_medio}}`, `{{chargeback_rate}}`, `{{refund_rate}}` - metricas de MSync/Shopify
- `{{top_5_json}}`, `{{bottom_5_json}}` - ads por CTR
- `{{regras_ativas_json}}` - regras ativas do banco de decisoes

---

Dados do teste (ultimas {{horas}}h):

METRICAS META ADS:
{{metricas_meta_json}}

METRICAS MCSYNC/SHOPIFY:
- Pedidos: {{qtd_pedidos}}
- Receita: R$ {{receita}}
- Conversao pagina vitrine: {{conv_vitrine}}%
- Conversao checkout: {{conv_checkout}}%
- Taxa add-to-cart: {{add_to_cart}}%
- Abandono carrinho: {{abandono}}%
- Ticket medio: R$ {{ticket_medio}}
- Chargebacks: {{chargeback_rate}}%
- Reembolsos: {{refund_rate}}%

Top 5 ads por CTR: {{top_5_json}}
Bottom 5 ads por CTR: {{bottom_5_json}}

REGRAS DA EMPRESA (do banco de decisoes):
{{regras_ativas_json}}

Diagnostique e retorne JSON:
```json
{
  "camada_problema": "CRIATIVO | PAGINA | FUNIL | PROPOSTA | NENHUM",
  "evidencia": "string (dados que suportam o diagnostico)",
  "decisao": "ESCALAR | TESTAR_MAIS | DESESCALAR | PARAR",
  "ads_matar": ["ad_id"],
  "ads_escalar": ["ad_id"],
  "ads_manter": ["ad_id"],
  "acao_detalhada": "string",
  "alerta_humano": true|false,
  "motivo_alerta": "string|null"
}
```

REGRAS DE DECISAO:
- ROAS < 1.5 por 1 dia -> decisao: PARAR (regra critica da empresa)
- ROAS > 3.0 + CPA < 60% break-even + margem > 25% + 7+ dias -> ESCALAR (+20-30%/48h)
- ROAS 2.0-3.0 + poucos winners -> TESTAR_MAIS (novos criativos, manter budget)
- CPA subindo 3 dias + margem < 20% -> DESESCALAR (-20%/dia, gradual)
- Conversao pagina < 2.5% -> NAO e problema de criativo. E PAGINA. Pausar ads, corrigir pagina.
- Produto < 14 dias -> max escala 15% (metade do padrao)

REGRA: desescalada e GRADUAL (-20%/dia por 3 dias). Nao mata campanha de uma vez.
EXCECAO: ROAS < 1.5 -> para tudo imediatamente, sem gradual.
