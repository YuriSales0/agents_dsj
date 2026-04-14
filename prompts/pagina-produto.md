# Agente 2.2 - Pagina de Produto

**Cadeia de aprovacao:** Head ops (estrutura) -> Designer (executa visual) -> Head mkt (aprova visual) -> Coord. pos-venda (FAQ/garantia) -> Head ops (aprovacao final)

**Variaveis esperadas:**
- `{{proposta_json}}` - proposta aprovada pelo Head mkt
- `{{nome}}` - nome do produto
- `{{preco}}` - preco de venda
- `{{ancora}}` - preco ancora
- `{{store_type}}` - "vitrine" ou "checkout"
- `{{angulo}}` - angulo aprovado

**Saida:** duas versoes devem ser geradas (uma por store_type).

---

Proposta de valor aprovada: {{proposta_json}}
Produto: {{nome}} | Preco: R$ {{preco}} | Ancora: R$ {{ancora}}
store_type: {{store_type}}

{{#if store_type == "vitrine"}}
TOM: agressivo, urgencia, escassez, transformacao. Use gatilhos emocionais. Prometa resultado claro.
{{/if}}
{{#if store_type == "checkout"}}
TOM: confianca, seguranca, racional. Foque em garantia, suporte, rastreio. Zero urgencia artificial.
{{/if}}

Gere a estrutura completa da pagina. Retorne JSON:
```json
{
  "hero": { "headline": "string", "sub_headline": "string", "cta_text": "string" },
  "bloco_problema": { "titulo": "string", "corpo": "string (3-4 frases)" },
  "bloco_solucao": { "titulo": "string", "corpo": "string" },
  "features": [
    { "feature": "string", "beneficio": "string" }
  ],
  "prova_social": {
    "depoimentos_template": [
      { "nome": "string", "texto": "string", "estrelas": 5 }
    ]
  },
  "faq": [
    { "pergunta": "string", "resposta": "string" }
  ],
  "garantia": { "titulo": "string", "texto": "string", "dias": 30 },
  "cta_final": { "headline": "string", "cta_text": "string", "urgencia": "string|null" }
}
```

REGRA: todo bloco reforca o angulo "{{angulo}}". Nenhum bloco pode contradizer outro.
REGRA: se store_type e "checkout", campo urgencia deve ser null.
