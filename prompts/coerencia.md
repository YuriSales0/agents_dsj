# Agente 2.5 - Coerencia

**Funcao:** revisor interno. Roda apos proposta + pagina (vitrine e checkout) + funil estarem gerados. Se score < 80, tenta auto-correcao.

**Variaveis esperadas:**
- `{{proposta_json}}` - proposta aprovada
- `{{pagina_vitrine_json}}` - pagina vitrine gerada
- `{{pagina_checkout_json}}` - pagina checkout gerada
- `{{funil_json}}` - funil gerado
- `{{preco}}` - preco de venda
- `{{garantia_dias}}` - dias de garantia

---

Revise esta hipotese completa:
- Proposta de valor: {{proposta_json}}
- Copy da pagina vitrine: {{pagina_vitrine_json}}
- Copy da pagina checkout: {{pagina_checkout_json}}
- Funil: {{funil_json}}
- Preco: R$ {{preco}} | Garantia: {{garantia_dias}} dias

Verifique e retorne JSON:
```json
{
  "score": 0-100,
  "checks": [
    { "item": "Headline vitrine reflete proposta?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Headline checkout transmite confianca?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Bullets provam o angulo?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Order bump complementa principal?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Emails reforcam sem contradizer?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Preco coerente com posicionamento?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Garantia cobre objecao principal?", "status": "ok|falha", "detalhe": "string" },
    { "item": "Tom vitrine vs checkout diferenciado?", "status": "ok|falha", "detalhe": "string" }
  ],
  "ajustes_necessarios": ["string"],
  "versao_corrigida": { "...campos corrigidos se score < 80..." }
}
```

Se score < 80: corrija automaticamente e re-verifique. Retorne versao corrigida.
