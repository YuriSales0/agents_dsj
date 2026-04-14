-- ============================================================================
-- Seed: itens do Gate da Loja (checklist bloqueante)
-- Fonte: /docs/SPEC.md secao 4 "Dados iniciais"
-- ============================================================================

INSERT INTO store_gate (id, label, category, approver) VALUES
('homepage',        'Homepage aprovada',                'ui_ux',      'head_ops'),
('store_prop',      'Proposta da store definida',       'ui_ux',      'head_ops'),
('visual_id',       'Identidade visual aprovada',       'ui_ux',      'head_mkt'),
('product_page',    'Pagina de produto aprovada',       'ui_ux',      'head_ops'),
('visual_page',     'Visual da pagina aprovado',        'ui_ux',      'head_mkt'),
('compliance',      'Compliance e termos legais',       'compliance', 'head_ops'),
('return_policy',   'Politica de devolucao',            'compliance', 'coord_pos'),
('faq',             'FAQ publicado',                    'compliance', 'coord_pos'),
('warranty',        'Termos de garantia',               'compliance', 'coord_pos'),
('shipping',        'Frete configurado e testado',      'config',     'head_ops'),
('checkout',        'Checkout configurado e testado',   'config',     'head_ops'),
('gateway',         'Gateway de pagamento ativo',       'config',     'head_ops'),
('product_launch',  'Produto aprovado para lancamento', 'final',      'head_geral')
ON CONFLICT (id) DO NOTHING;
