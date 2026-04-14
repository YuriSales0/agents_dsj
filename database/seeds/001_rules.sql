-- ============================================================================
-- Seed: regras iniciais (manuais, da empresa)
-- Fonte: /docs/SPEC.md secao 4 "Dados iniciais"
-- ============================================================================

INSERT INTO rules (metric, condition, value, period, action, severity, source, approved_by) VALUES
('ROAS', '<', '1.5', '1 dia', 'Parar tudo imediatamente', 'critical', 'manual', 'head_geral'),
('CPA', '>', '80% break-even', '2 dias', 'Desescalar 30%/dia', 'high', 'manual', 'head_mkt'),
('Chargeback', '>', '1.5%', 'acumulado', 'Pausar + revisar pagina', 'critical', 'manual', 'head_ops'),
('Margem liquida', '<', '15%', '7 dias', 'Revisar custos e preco', 'high', 'manual', 'head_ops'),
('Reembolso', '>', '5%', '7 dias', 'Pausar + revisar promessa vs produto', 'high', 'manual', 'coord_pos'),
('Conversao pagina', '<', '2.5%', '3 dias', 'Pausar ads, corrigir pagina primeiro', 'high', 'manual', 'head_ops'),
('Produto novo escala', '>', '15%', 'produto < 14 dias', 'Max escala 15%', 'medium', 'manual', 'head_geral')
ON CONFLICT DO NOTHING;
