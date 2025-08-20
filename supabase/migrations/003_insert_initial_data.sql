-- Inserir dados iniciais para operadoras de saúde
INSERT INTO operadoras (nome, cnpj, telefone, email, endereco, contato_responsavel, status) VALUES
('Unimed Nacional', '12.345.678/0001-90', '(11) 3456-7890', 'contato@unimed.com.br', 'Rua das Flores, 123 - São Paulo/SP', 'João Silva', 'ativo'),
('Bradesco Saúde', '23.456.789/0001-01', '(11) 4567-8901', 'saude@bradesco.com.br', 'Av. Paulista, 456 - São Paulo/SP', 'Maria Santos', 'ativo'),
('SulAmérica Saúde', '34.567.890/0001-12', '(11) 5678-9012', 'atendimento@sulamerica.com.br', 'Rua do Comércio, 789 - São Paulo/SP', 'Pedro Costa', 'ativo'),
('Amil', '45.678.901/0001-23', '(11) 6789-0123', 'relacionamento@amil.com.br', 'Av. das Nações, 321 - São Paulo/SP', 'Ana Oliveira', 'ativo'),
('NotreDame Intermédica', '56.789.012/0001-34', '(11) 7890-1234', 'parceiros@gndi.com.br', 'Rua da Saúde, 654 - São Paulo/SP', 'Carlos Lima', 'ativo');

-- Inserir dados iniciais para fornecedores
INSERT INTO fornecedores (nome, cnpj, telefone, email, endereco, contato_responsavel, especialidade, status) VALUES
('Roche Farmacêutica', '11.222.333/0001-44', '(11) 2222-3333', 'vendas@roche.com.br', 'Av. Engenheiro Billings, 1729 - São Paulo/SP', 'Roberto Alves', 'Oncológicos', 'ativo'),
('Novartis Biociências', '22.333.444/0001-55', '(11) 3333-4444', 'comercial@novartis.com.br', 'Av. Prof. Vicente Rao, 90 - São Paulo/SP', 'Fernanda Rocha', 'Alta complexidade', 'ativo'),
('Janssen-Cilag', '33.444.555/0001-66', '(11) 4444-5555', 'atendimento@janssen.com.br', 'Rodovia Presidente Dutra, km 154 - São José dos Campos/SP', 'Marcos Pereira', 'Imunológicos', 'ativo'),
('Distribuidora Farmacêutica ABC', '44.555.666/0001-77', '(11) 5555-6666', 'pedidos@distfarm.com.br', 'Rua dos Distribuidores, 100 - São Paulo/SP', 'Lucia Martins', 'Distribuição geral', 'ativo'),
('Farmácia Hospitalar XYZ', '55.666.777/0001-88', '(11) 6666-7777', 'compras@farmhospital.com.br', 'Av. Hospitalar, 200 - São Paulo/SP', 'Ricardo Souza', 'Medicamentos especiais', 'ativo');

-- Inserir medicamentos de exemplo
INSERT INTO medicamentos (
  codigo_cmed,
  nome,
  principio_ativo,
  concentracao,
  forma_farmaceutica,
  apresentacao,
  laboratorio,
  registro_anvisa,
  preco_maximo,
  categoria,
  controlado,
  alto_custo,
  interacoes_medicamentosas,
  contraindicacoes,
  status
) VALUES
('90123456', 'Adalimumabe 40mg', 'Adalimumabe', '40mg/0,8mL', 'Solução injetável', 'Seringa preenchida', 'AbbVie', '1234567890123', 5000.00, 'Imunobiológico', false, true, ARRAY['Metotrexato', 'Corticosteroides'], 'Contraindicado em infecções ativas', 'ativo'),
('90234567', 'Rituximabe 500mg', 'Rituximabe', '500mg/50mL', 'Concentrado para solução', 'Frasco-ampola', 'Roche', '2345678901234', 8000.00, 'Imunobiológico', false, true, ARRAY['Vacinas vivas', 'Imunossupressores'], 'Contraindicado em gravidez', 'ativo'),
('90345678', 'Trastuzumabe 440mg', 'Trastuzumabe', '440mg', 'Pó liofilizado', 'Frasco-ampola', 'Roche', '3456789012345', 12000.00, 'Imunobiológico', false, true, ARRAY['Antraciclinas', 'Ciclofosfamida'], 'Contraindicado em cardiopatia', 'ativo'),
('90456789', 'Bevacizumabe 400mg', 'Bevacizumabe', '400mg/16mL', 'Concentrado para solução', 'Frasco-ampola', 'Roche', '4567890123456', 15000.00, 'Imunobiológico', false, true, ARRAY['Anticoagulantes', 'Aspirina'], 'Contraindicado em hemorragias', 'ativo'),
('90567890', 'Infliximabe 100mg', 'Infliximabe', '100mg', 'Pó liofilizado', 'Frasco-ampola', 'Janssen', '5678901234567', 6000.00, 'Imunobiológico', false, true, ARRAY['Metotrexato', 'Azatioprina'], 'Contraindicado em tuberculose ativa', 'ativo');

-- Inserir um paciente de exemplo
INSERT INTO pacientes (nome, cpf, rg, data_nascimento, telefone, email, endereco, operadora_id, numero_carteirinha, status, observacoes) VALUES
('Maria Silva Santos', '123.456.789-00', '12.345.678-9', '1975-03-15', '(11) 9876-5432', 'maria.santos@email.com', 'Rua das Palmeiras, 456 - São Paulo/SP', (SELECT id FROM operadoras WHERE nome = 'Unimed Nacional' LIMIT 1), '123456789012345', 'ativo', 'Paciente oncológica em tratamento');

-- Inserir um processo kanban de exemplo
INSERT INTO processos_kanban (paciente_id, medicamento_id, titulo, descricao, status, prioridade, responsavel, observacoes) VALUES
((SELECT id FROM pacientes LIMIT 1), (SELECT id FROM medicamentos LIMIT 1), 'Solicitação Adalimumabe - João Silva', 'Processo para dispensação de Adalimumabe 40mg para tratamento de artrite reumatoide', 'contato', 'alta', 'Farmacêutico Responsável', 'Primeiro contato realizado - aguardando documentação');