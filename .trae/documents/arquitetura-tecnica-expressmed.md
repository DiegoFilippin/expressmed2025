# Documento de Arquitetura Técnica - ExpressMed

## 1. Design da Arquitetura

```mermaid
graph TD
    A[Navegador do Usuário] --> B[Aplicação Frontend React]
    B --> C[SDK Supabase]
    C --> D[Serviços Supabase]
    B --> E[API CMED Externa]
    
    subgraph "Camada Frontend"
        B
    end
    
    subgraph "Camada de Serviços (Supabase)"
        D
        F[Banco PostgreSQL]
        G[Autenticação]
        H[Storage de Arquivos]
    end
    
    subgraph "Serviços Externos"
        E
        I[API de Notificações]
    end
    
    D --> F
    D --> G
    D --> H
    B --> I
```

## 2. Descrição das Tecnologias

- **Frontend**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Bibliotecas Adicionais**: React Query, React Hook Form, Recharts, React DnD
- **Integrações**: API CMED, serviços de notificação (email/SMS)

## 3. Definições de Rotas

| Rota | Propósito |
|------|----------|
| / | Dashboard principal com indicadores e alertas |
| /pacientes | Listagem e busca de pacientes |
| /pacientes/:id | Detalhes e prontuário do paciente |
| /pacientes/novo | Cadastro de novo paciente |
| /medicamentos | Gestão de medicamentos e integração CMED |
| /operadoras | Cadastro e gestão de operadoras de saúde |
| /fornecedores | Gestão de fornecedores e cotações |
| /kanban | Fluxo de trabalho visual estilo Kanban |
| /relatorios | Relatórios de dispensação e análises |
| /relatorios/financeiro | Análises financeiras detalhadas |
| /configuracoes | Configurações do sistema e alertas |
| /login | Página de autenticação |

## 4. Definições de API

### 4.1 APIs Principais

**Gestão de Pacientes**
```
GET /api/pacientes
POST /api/pacientes
PUT /api/pacientes/:id
DELETE /api/pacientes/:id
```

Request (POST):
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|------------------|------|-------------|----------|
| nome | string | true | Nome completo do paciente |
| cpf | string | true | CPF do paciente |
| telefone | string | true | Telefone de contato |
| email | string | false | Email do paciente |
| operadora_id | uuid | true | ID da operadora de saúde |
| endereco | object | true | Dados completos do endereço |

Response:
| Nome do Parâmetro | Tipo | Descrição |
|------------------|------|----------|
| id | uuid | ID único do paciente |
| status | boolean | Status da operação |
| message | string | Mensagem de retorno |

**Análise de Interações Medicamentosas**
```
POST /api/interacoes/verificar
```

Request:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|------------------|------|-------------|----------|
| medicamentos | array | true | Lista de IDs dos medicamentos |
| paciente_id | uuid | true | ID do paciente |

Response:
| Nome do Parâmetro | Tipo | Descrição |
|------------------|------|----------|
| interacoes | array | Lista de interações encontradas |
| severidade | string | Nível de severidade (baixa/média/alta) |
| recomendacoes | array | Recomendações farmacêuticas |

**Integração CMED**
```
GET /api/cmed/medicamentos/:codigo
GET /api/cmed/buscar?nome={nome}
```

## 5. Diagrama da Arquitetura do Servidor

```mermaid
graph TD
    A[Cliente / Frontend] --> B[Camada de Componentes React]
    B --> C[Camada de Serviços]
    C --> D[Camada de Dados Supabase]
    D --> E[(Banco PostgreSQL)]
    
    subgraph "Frontend React"
        B
        F[Gerenciamento de Estado]
        G[Roteamento]
    end
    
    subgraph "Serviços"
        C
        H[Autenticação]
        I[Validações]
    end
    
    subgraph "Dados"
        D
        E
        J[Storage de Arquivos]
    end
```

## 6. Modelo de Dados

### 6.1 Definição do Modelo de Dados

```mermaid
erDiagram
    PACIENTES ||--o{ DISPENSACOES : recebe
    PACIENTES }o--|| OPERADORAS : "pertence a"
    MEDICAMENTOS ||--o{ DISPENSACOES : "é dispensado"
    MEDICAMENTOS }o--|| FORNECEDORES : "fornecido por"
    FORNECEDORES ||--o{ COTACOES : realiza
    OPERADORAS ||--o{ CONTRATOS : possui
    DISPENSACOES ||--|| PROCESSOS_KANBAN : "gera processo"
    
    PACIENTES {
        uuid id PK
        string nome
        string cpf
        string telefone
        string email
        uuid operadora_id FK
        jsonb endereco
        jsonb protocolos_medicamentosos
        timestamp created_at
        timestamp updated_at
    }
    
    OPERADORAS {
        uuid id PK
        string nome
        string cnpj
        jsonb contatos
        text observacoes
        timestamp created_at
    }
    
    MEDICAMENTOS {
        uuid id PK
        string codigo_cmed
        string nome
        string principio_ativo
        string laboratorio
        decimal preco_maximo
        jsonb dados_cmed
        timestamp created_at
    }
    
    FORNECEDORES {
        uuid id PK
        string nome
        string cnpj
        jsonb contatos
        jsonb medicamentos_disponiveis
        timestamp created_at
    }
    
    DISPENSACOES {
        uuid id PK
        uuid paciente_id FK
        uuid medicamento_id FK
        integer quantidade
        decimal valor_compra
        decimal valor_negociado
        date data_dispensacao
        text orientacoes_farmaceuticas
        timestamp created_at
    }
    
    COTACOES {
        uuid id PK
        uuid fornecedor_id FK
        uuid medicamento_id FK
        decimal preco_unitario
        integer quantidade_minima
        date validade_cotacao
        timestamp created_at
    }
    
    PROCESSOS_KANBAN {
        uuid id PK
        uuid dispensacao_id FK
        string status
        jsonb historico_status
        timestamp data_inicio
        timestamp data_conclusao
    }
    
    CONTRATOS {
        uuid id PK
        uuid operadora_id FK
        decimal percentual_cobertura
        jsonb medicamentos_cobertos
        date vigencia_inicio
        date vigencia_fim
    }
```

### 6.2 Linguagem de Definição de Dados

**Tabela de Pacientes**
```sql
-- Criar tabela
CREATE TABLE pacientes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    cpf VARCHAR(11) UNIQUE NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    operadora_id UUID REFERENCES operadoras(id),
    endereco JSONB NOT NULL,
    protocolos_medicamentosos JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_pacientes_cpf ON pacientes(cpf);
CREATE INDEX idx_pacientes_operadora ON pacientes(operadora_id);
CREATE INDEX idx_pacientes_nome ON pacientes USING gin(to_tsvector('portuguese', nome));

-- Permissões Supabase
GRANT SELECT ON pacientes TO anon;
GRANT ALL PRIVILEGES ON pacientes TO authenticated;
```

**Tabela de Operadoras**
```sql
CREATE TABLE operadoras (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    cnpj VARCHAR(14) UNIQUE NOT NULL,
    contatos JSONB DEFAULT '{}',
    observacoes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_operadoras_cnpj ON operadoras(cnpj);
GRANT SELECT ON operadoras TO anon;
GRANT ALL PRIVILEGES ON operadoras TO authenticated;
```

**Tabela de Medicamentos**
```sql
CREATE TABLE medicamentos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo_cmed VARCHAR(20) UNIQUE NOT NULL,
    nome VARCHAR(500) NOT NULL,
    principio_ativo VARCHAR(500),
    laboratorio VARCHAR(255),
    preco_maximo DECIMAL(10,2),
    dados_cmed JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_medicamentos_codigo ON medicamentos(codigo_cmed);
CREATE INDEX idx_medicamentos_nome ON medicamentos USING gin(to_tsvector('portuguese', nome));
GRANT SELECT ON medicamentos TO anon;
GRANT ALL PRIVILEGES ON medicamentos TO authenticated;
```

**Tabela de Dispensações**
```sql
CREATE TABLE dispensacoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    paciente_id UUID REFERENCES pacientes(id) NOT NULL,
    medicamento_id UUID REFERENCES medicamentos(id) NOT NULL,
    quantidade INTEGER NOT NULL,
    valor_compra DECIMAL(10,2),
    valor_negociado DECIMAL(10,2),
    data_dispensacao DATE NOT NULL,
    orientacoes_farmaceuticas TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_dispensacoes_paciente ON dispensacoes(paciente_id);
CREATE INDEX idx_dispensacoes_data ON dispensacoes(data_dispensacao DESC);
CREATE INDEX idx_dispensacoes_medicamento ON dispensacoes(medicamento_id);
GRANT SELECT ON dispensacoes TO anon;
GRANT ALL PRIVILEGES ON dispensacoes TO authenticated;
```

**Tabela de Processos Kanban**
```sql
CREATE TABLE processos_kanban (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dispensacao_id UUID REFERENCES dispensacoes(id) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'contato_inicial',
    historico_status JSONB DEFAULT '[]',
    data_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data_conclusao TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_kanban_status ON processos_kanban(status);
CREATE INDEX idx_kanban_data_inicio ON processos_kanban(data_inicio DESC);
GRANT SELECT ON processos_kanban TO anon;
GRANT ALL PRIVILEGES ON processos_kanban TO authenticated;

-- Dados iniciais
INSERT INTO operadoras (nome, cnpj, contatos) VALUES 
('Unimed Nacional', '12345678000199', '{"telefone": "11999999999", "email": "contato@unimed.com.br"}'),
('Bradesco Saúde', '98765432000188', '{"telefone": "11888888888", "email": "saude@bradesco.com.br"}');
```