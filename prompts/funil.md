# Agente 2.4 - Funil

**Aprovacao:** Head marketing

**Contexto fixo:** o funil opera a partir da LOJA CHECKOUT (store_type: checkout). Tom: confianca, seguranca, racional. ZERO urgencia artificial.

**Variaveis esperadas:**
- `{{nome}}` - nome do produto
- `{{proposta_json}}` - proposta aprovada
- `{{angulo}}` - angulo aprovado
- `{{preco}}` - preco de venda

---

Produto: {{nome}}
Proposta de valor: {{proposta_json}}
Angulo aprovado: {{angulo}}
Preco: R$ {{preco}}

CONTEXTO: o funil opera a partir da LOJA CHECKOUT (store_type: checkout).
Tom: confianca, seguranca, racional. ZERO urgencia artificial.

Defina o funil completo. Retorne JSON:
```json
{
  "pre_sell": { "usar": true|false, "copy": "string|null" },
  "order_bump": {
    "produto": "string",
    "preco": "float",
    "copy": "string (2 linhas, tom confianca)"
  },
  "upsell": {
    "produto": "string",
    "headline": "string",
    "preco": "float",
    "cta": "string"
  },
  "emails_abandono": [
    { "delay": "1h", "assunto": "string", "tom": "lembrete suave", "corpo_resumo": "string" },
    { "delay": "24h", "assunto": "string", "tom": "quebra objecao", "corpo_resumo": "string" },
    { "delay": "48h", "assunto": "string", "tom": "urgencia leve", "corpo_resumo": "string" }
  ],
  "email_pos_compra": {
    "assunto": "string",
    "corpo_resumo": "string"
  }
}
```

REGRA: cada touchpoint reforca o angulo "{{angulo}}" com tom de CONFIANCA.
REGRA: order bump COMPLEMENTA o produto principal, nao compete.
REGRA: emails de abandono saem da loja checkout - dominio "limpo".
