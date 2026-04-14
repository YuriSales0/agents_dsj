# Prompts dos Agentes

Templates Markdown com variaveis estilo Handlebars (`{{var}}`, `{{#if ...}}...{{/if}}`).
Carregados pelos workflows N8N ou pelo backend para montar o payload enviado ao Claude API.

## Mapa

| Arquivo | Agente | Fase | Aprovacao |
|---------|--------|------|-----------|
| `proposta-valor.md` | 2.1 | Hipotese | Head marketing |
| `pagina-produto.md` | 2.2 | Hipotese | HO -> DS -> HM -> CP -> HO |
| `precificacao.md` | 2.3 | Hipotese | Head ops |
| `funil.md` | 2.4 | Hipotese | Head marketing |
| `coerencia.md` | 2.5 | Hipotese | Automatico (auto-correcao se score < 80) |
| `criativos.md` | 3.1 | Teste | Head marketing (por criativo) |
| `diagnostico.md` | 3.3 | Teste | Alerta humano condicional |

## Convencoes

- Todo prompt termina com um bloco JSON que define a estrutura esperada de saida.
- REGRAS em caixa alta sao constraints duros (nao negociaveis).
- Variaveis nao preenchidas devem ser substituidas por `null` ou string vazia.
- Cada prompt pode ser versionado via git; mudancas em prompts sao decisoes registradas em `decisions`.
