-- ExpressMed Database Schema
-- Criação das tabelas principais do sistema

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Tabela de Operadoras de Saúde
CREATE TABLE operadoras (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco TEXT,
    contato_responsavel VARCHAR(255),
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Fornecedores
CREATE TABLE fornecedores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco TEXT,
    contato_responsavel VARCHAR(255),
    especialidade TEXT,
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Medicamentos (integração com CMED)
CREATE TABLE medicamentos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_cmed VARCHAR(20) UNIQUE,
    nome VARCHAR(500) NOT NULL,
    principio_ativo VARCHAR(500),
    concentracao VARCHAR(200),
    forma_farmaceutica VARCHAR(100),
    apresentacao VARCHAR(200),
    laboratorio VARCHAR(255),
    registro_anvisa VARCHAR(50),
    preco_maximo DECIMAL(10,2),
    categoria VARCHAR(100),
    controlado BOOLEAN DEFAULT FALSE,
    alto_custo BOOLEAN DEFAULT TRUE,
    interacoes_medicamentosas TEXT[],
    contraindicacoes TEXT,
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo', 'descontinuado')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Pacientes
CREATE TABLE pacientes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    rg VARCHAR(20),
    data_nascimento DATE NOT NULL,
    sexo VARCHAR(10) CHECK (sexo IN ('masculino', 'feminino', 'outro')),
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco TEXT,
    cep VARCHAR(10),
    cidade VARCHAR(100),
    estado VARCHAR(2),
    operadora_id UUID REFERENCES operadoras(id),
    numero_carteirinha VARCHAR(50),
    medico_responsavel VARCHAR(255),
    crm_medico VARCHAR(20),
    diagnostico TEXT,
    observacoes TEXT,
    alergias TEXT[],
    medicamentos_em_uso TEXT[],
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo', 'suspenso')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Contratos (entre operadoras e fornecedores)
CREATE TABLE contratos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    operadora_id UUID REFERENCES operadoras(id) ON DELETE CASCADE,
    fornecedor_id UUID REFERENCES fornecedores(id) ON DELETE CASCADE,
    medicamento_id UUID REFERENCES medicamentos(id) ON DELETE CASCADE,
    preco_negociado DECIMAL(10,2) NOT NULL,
    desconto_percentual DECIMAL(5,2),
    data_inicio DATE NOT NULL,
    data_fim DATE,
    observacoes TEXT,
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo', 'vencido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Cotações
CREATE TABLE cotacoes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE,
    medicamento_id UUID REFERENCES medicamentos(id) ON DELETE CASCADE,
    operadora_id UUID REFERENCES operadoras(id),
    fornecedor_id UUID REFERENCES fornecedores(id),
    quantidade INTEGER NOT NULL,
    preco_unitario DECIMAL(10,2),
    preco_total DECIMAL(10,2),
    desconto DECIMAL(10,2) DEFAULT 0,
    valor_final DECIMAL(10,2),
    data_cotacao TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data_validade DATE,
    observacoes TEXT,
    status VARCHAR(20) DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovada', 'rejeitada', 'expirada')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Dispensações
CREATE TABLE dispensacoes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE,
    medicamento_id UUID REFERENCES medicamentos(id) ON DELETE CASCADE,
    cotacao_id UUID REFERENCES cotacoes(id),
    quantidade_dispensada INTEGER NOT NULL,
    data_dispensacao TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    farmaceutico_responsavel VARCHAR(255),
    crf_farmaceutico VARCHAR(20),
    lote_medicamento VARCHAR(50),
    data_validade_medicamento DATE,
    observacoes TEXT,
    receita_medica_url TEXT,
    comprovante_entrega_url TEXT,
    status VARCHAR(20) DEFAULT 'dispensado' CHECK (status IN ('dispensado', 'entregue', 'devolvido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela do Sistema Kanban
CREATE TABLE processos_kanban (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE,
    medicamento_id UUID REFERENCES medicamentos(id) ON DELETE CASCADE,
    cotacao_id UUID REFERENCES cotacoes(id),
    dispensacao_id UUID REFERENCES dispensacoes(id),
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    prioridade VARCHAR(20) DEFAULT 'media' CHECK (prioridade IN ('baixa', 'media', 'alta', 'urgente')),
    status VARCHAR(30) DEFAULT 'contato' CHECK (status IN ('contato', 'cotacao', 'compra', 'dispensacao', 'envio', 'recebimento', 'concluido')),
    data_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data_prevista DATE,
    data_conclusao TIMESTAMP WITH TIME ZONE,
    responsavel VARCHAR(255),
    observacoes TEXT,
    posicao INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX idx_pacientes_cpf ON pacientes(cpf);
CREATE INDEX idx_pacientes_operadora ON pacientes(operadora_id);
CREATE INDEX idx_medicamentos_cmed ON medicamentos(codigo_cmed);
CREATE INDEX idx_medicamentos_nome ON medicamentos(nome);
CREATE INDEX idx_cotacoes_paciente ON cotacoes(paciente_id);
CREATE INDEX idx_cotacoes_status ON cotacoes(status);
CREATE INDEX idx_dispensacoes_paciente ON dispensacoes(paciente_id);
CREATE INDEX idx_dispensacoes_data ON dispensacoes(data_dispensacao);
CREATE INDEX idx_kanban_status ON processos_kanban(status);
CREATE INDEX idx_kanban_paciente ON processos_kanban(paciente_id);

-- Triggers para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_operadoras_updated_at BEFORE UPDATE ON operadoras FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fornecedores_updated_at BEFORE UPDATE ON fornecedores FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_medicamentos_updated_at BEFORE UPDATE ON medicamentos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pacientes_updated_at BEFORE UPDATE ON pacientes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_contratos_updated_at BEFORE UPDATE ON contratos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cotacoes_updated_at BEFORE UPDATE ON cotacoes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_dispensacoes_updated_at BEFORE UPDATE ON dispensacoes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_processos_kanban_updated_at BEFORE UPDATE ON processos_kanban FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Habilitar Row Level Security (RLS)
ALTER TABLE operadoras ENABLE ROW LEVEL SECURITY;
ALTER TABLE fornecedores ENABLE ROW LEVEL SECURITY;
ALTER TABLE medicamentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE contratos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cotacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE dispensacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE processos_kanban ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança básicas (permitir acesso autenticado)
CREATE POLICY "Permitir acesso autenticado" ON operadoras FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON fornecedores FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON medicamentos FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON pacientes FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON contratos FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON cotacoes FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON dispensacoes FOR ALL TO authenticated USING (true);
CREATE POLICY "Permitir acesso autenticado" ON processos_kanban FOR ALL TO authenticated USING (true);

-- Conceder permissões para roles anon e authenticated
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon;