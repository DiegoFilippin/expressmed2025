-- Adicionar campo registro_ans à tabela operadoras
ALTER TABLE operadoras 
ADD COLUMN registro_ans VARCHAR(20);

-- Adicionar comentário ao campo
COMMENT ON COLUMN operadoras.registro_ans IS 'Número de registro da operadora na ANS (Agência Nacional de Saúde Suplementar)';