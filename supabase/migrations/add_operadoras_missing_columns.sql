-- Adicionar colunas faltantes na tabela operadoras
ALTER TABLE operadoras 
ADD COLUMN IF NOT EXISTS tipo_contrato VARCHAR(50),
ADD COLUMN IF NOT EXISTS percentual_desconto DECIMAL(5,2) DEFAULT 0.00,
ADD COLUMN IF NOT EXISTS prazo_reembolso INTEGER DEFAULT 30;

-- Comentários para documentação
COMMENT ON COLUMN operadoras.tipo_contrato IS 'Tipo de contrato: Particular, Convênio, SUS, Plano de Saúde';
COMMENT ON COLUMN operadoras.percentual_desconto IS 'Percentual de desconto oferecido pela operadora (0-100%)';
COMMENT ON COLUMN operadoras.prazo_reembolso IS 'Prazo de reembolso em dias';