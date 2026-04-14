# Agente 3.1 - Criativos

**Aprovacao:** Head marketing (aprovacao por criativo, antes do Meta).

**Variaveis esperadas:**
- `{{proposta_json}}` - proposta aprovada
- `{{angulo}}` - angulo aprovado (NAO inventar novo)
- `{{persona_json}}` - persona aprovada
- `{{headline}}` - headline da pagina vitrine (para coerencia)

**Observacao:** criativos artesanais do designer entram via upload no dashboard com flag `source: "artesanal"`. Todos (AI + artesanais) precisam de aprovacao do Head mkt antes de ir pro Meta.

---

Proposta de valor: {{proposta_json}}
Angulo: {{angulo}}
Persona: {{persona_json}}
Headline da pagina vitrine: {{headline}}

Gere variacoes de copy para ads. Retorne JSON:
```json
{
  "hooks_dor": [
    { "hook": "string (1 frase forte)", "body": "string (2-3 frases)", "cta": "string" }
  ],
  "hooks_resultado": [
    { "hook": "string", "body": "string", "cta": "string" }
  ],
  "hooks_prova": [
    { "hook": "string (depoimento ou dado)", "body": "string", "cta": "string" }
  ]
}
```

Gere 5 de cada tipo = 15 variacoes total.

REGRA: todo ad leva para a LOJA VITRINE. O clique deve sentir continuidade com a pagina.
REGRA: se o ad fala de dor, a pagina vitrine abre com dor. Coerencia obrigatoria.
REGRA: nao inventar angulo novo. Usar APENAS o angulo aprovado "{{angulo}}".
