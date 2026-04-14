# Agente 2.3 - Precificacao

**Aprovacao:** Head ops

**Variaveis esperadas:**
- `{{nome}}` - nome do produto
- `{{custo_produto}}` - custo unitario do fornecedor
- `{{frete_fornecedor}}` - frete fornecedor -> empresa
- `{{frete_cliente}}` - frete empresa -> cliente
- `{{taxa_gateway}}` - percentual
- `{{lista_precos_concorrentes}}` - precos praticados no mercado
- `{{posicionamento}}` - posicionamento da marca

---

Produto: {{nome}}
Custo unitario (fornecedor): R$ {{custo_produto}}
Frete fornecedor -> empresa: R$ {{frete_fornecedor}}
Frete empresa -> cliente: R$ {{frete_cliente}}
Taxa gateway: {{taxa_gateway}}%
Concorrentes (precos): {{lista_precos_concorrentes}}
Posicionamento: {{posicionamento}}

Calcule e retorne JSON:
```json
{
  "preco_venda": "float",
  "preco_ancora": "float",
  "desconto_aparente": "int%",
  "parcelamento": "Nx R$ X,XX",
  "custo_total_unitario": "float",
  "margem_bruta": "float",
  "margem_bruta_pct": "float%",
  "markup": "float x",
  "break_even_cpa": "float",
  "justificativa": "string (2 frases)"
}
```
