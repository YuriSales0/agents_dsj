-- ============================================================================
-- agents_dsj - Schema inicial
-- Fonte: /docs/SPEC.md secao 4
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Tabela: decisions
-- Banco de decisoes (AI + humano). Cada decisao fica registrada para
-- auditoria e para o fluxo de aprendizado.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS decisions (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    decision_maker VARCHAR(50) NOT NULL,
    product VARCHAR(200),
    phase VARCHAR(20) CHECK (phase IN ('mineracao', 'hipotese', 'teste', 'financeiro', 'geral')),
    situation TEXT NOT NULL,
    ai_suggestion TEXT NOT NULL,
    human_decision TEXT NOT NULL,
    agreed BOOLEAN NOT NULL,
    reason TEXT,
    outcome TEXT,
    metrics_before JSONB,
    metrics_after JSONB,
    learned_rule TEXT,
    category VARCHAR(50) CHECK (category IN (
        'threshold', 'diagnostic', 'risk', 'creative', 'supplier', 'pricing', 'other'
    )),
    confidence_score INT DEFAULT 0 CHECK (confidence_score BETWEEN 0 AND 100)
);

CREATE INDEX IF NOT EXISTS idx_decisions_phase ON decisions(phase);
CREATE INDEX IF NOT EXISTS idx_decisions_category ON decisions(category);
CREATE INDEX IF NOT EXISTS idx_decisions_decision_maker ON decisions(decision_maker);
CREATE INDEX IF NOT EXISTS idx_decisions_timestamp ON decisions(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_decisions_agreed ON decisions(agreed);

-- ----------------------------------------------------------------------------
-- Tabela: rules
-- Regras da empresa. "manual" = criadas pelo time; "learned" = extraidas pelo
-- sistema a partir de decisoes com discordancia (campo reason).
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rules (
    id SERIAL PRIMARY KEY,
    metric VARCHAR(100) NOT NULL,
    condition VARCHAR(10) NOT NULL,
    value VARCHAR(50) NOT NULL,
    period VARCHAR(50),
    action TEXT NOT NULL,
    severity VARCHAR(20) CHECK (severity IN ('critical', 'high', 'medium', 'low')),
    source VARCHAR(20) CHECK (source IN ('manual', 'learned')),
    source_decision_id INT REFERENCES decisions(id),
    approved_by VARCHAR(50),
    times_applied INT DEFAULT 0,
    times_overridden INT DEFAULT 0,
    accuracy DECIMAL(5,2) GENERATED ALWAYS AS (
        CASE WHEN (times_applied + times_overridden) > 0
        THEN times_applied::decimal / (times_applied + times_overridden) * 100
        ELSE 0 END
    ) STORED,
    auto_approved BOOLEAN DEFAULT FALSE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rules_active ON rules(active);
CREATE INDEX IF NOT EXISTS idx_rules_severity ON rules(severity);
CREATE INDEX IF NOT EXISTS idx_rules_source ON rules(source);

-- ----------------------------------------------------------------------------
-- Tabela: approval_queue
-- Fila de aprovacoes humanas. Cada item da cadeia de um workflow que
-- precisa de gate humano entra aqui.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS approval_queue (
    id SERIAL PRIMARY KEY,
    flow VARCHAR(100) NOT NULL,
    decision_key VARCHAR(100) NOT NULL,
    role_required VARCHAR(50) NOT NULL,
    product VARCHAR(200),
    context TEXT,
    ai_output JSONB,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined', 'adjust')),
    decided_by VARCHAR(50),
    decided_at TIMESTAMPTZ,
    adjustment_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_approval_status ON approval_queue(status);
CREATE INDEX IF NOT EXISTS idx_approval_role ON approval_queue(role_required);
CREATE INDEX IF NOT EXISTS idx_approval_flow ON approval_queue(flow);
CREATE INDEX IF NOT EXISTS idx_approval_created ON approval_queue(created_at DESC);

-- ----------------------------------------------------------------------------
-- Tabela: store_gate
-- Checklist bloqueante de pre-lancamento. Enquanto qualquer item estiver
-- approved=false, marketing fica 100% bloqueado.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS store_gate (
    id VARCHAR(50) PRIMARY KEY,
    label VARCHAR(200) NOT NULL,
    category VARCHAR(20) CHECK (category IN ('ui_ux', 'compliance', 'config', 'final')),
    approver VARCHAR(50) NOT NULL,
    approved BOOLEAN DEFAULT FALSE,
    approved_at TIMESTAMPTZ,
    approved_by VARCHAR(50)
);

CREATE INDEX IF NOT EXISTS idx_store_gate_category ON store_gate(category);
CREATE INDEX IF NOT EXISTS idx_store_gate_approved ON store_gate(approved);

-- ----------------------------------------------------------------------------
-- View helper: gate bloqueante
-- SELECT * FROM v_store_gate_open retorna linhas se houver pendencias.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW v_store_gate_open AS
SELECT id, label, category, approver
FROM store_gate
WHERE approved = FALSE
ORDER BY category, id;
