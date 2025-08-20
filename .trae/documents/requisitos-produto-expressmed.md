# Documento de Requisitos do Produto - ExpressMed

## 1. Visão Geral do Produto

Plataforma abrangente para gestão de pacientes de farmácia especializada em delivery de medicamentos de alto custo. O sistema otimiza o atendimento ao paciente, reduz custos operacionais para operadoras de saúde e gera relatórios estratégicos para tomada de decisão.

A plataforma resolve problemas críticos de gestão farmacêutica: controle de dispensação, rastreamento de tratamentos, análise de custos e coordenação entre pacientes, operadoras e fornecedores.

## 2. Funcionalidades Principais

### 2.1 Papéis de Usuário

| Papel | Método de Registro | Permissões Principais |
|-------|-------------------|----------------------|
| Farmacêutico | Cadastro administrativo | Acesso completo ao sistema, gestão de pacientes, dispensação |
| Administrador | Cadastro direto | Configurações do sistema, relatórios gerenciais, gestão de usuários |
| Operador | Convite por administrador | Cadastro de dados, acompanhamento de processos |

### 2.2 Módulos Funcionais

Nossa plataforma ExpressMed consiste nas seguintes páginas principais:

1. **Dashboard Principal**: visão geral de indicadores, alertas de dispensação, fluxo Kanban resumido
2. **Gestão de Pacientes**: cadastro detalhado, prontuário eletrônico, histórico de dispensação
3. **Gestão de Medicamentos**: cadastro baseado em CMED, análise de interações, controle de estoque
4. **Gestão de Operadoras**: cadastro de operadoras, contatos, observações e contratos
5. **Gestão de Fornecedores**: dados de fornecedores, medicamentos disponíveis, histórico de cotações
6. **Fluxo de Trabalho Kanban**: gerenciamento visual das etapas do processo de dispensação
7. **Relatórios e Análises**: relatórios de dispensação, análises financeiras, insights estratégicos
8. **Configurações**: parâmetros do sistema, alertas automáticos, integrações

### 2.3 Detalhes das Páginas

| Nome da Página | Nome do Módulo | Descrição da Funcionalidade |
|----------------|----------------|-----------------------------|
| Dashboard Principal | Indicadores Gerais | Exibir métricas principais, alertas de dispensação pendentes, resumo do fluxo Kanban |
| Dashboard Principal | Alertas Automáticos | Notificar sobre remessas de medicamentos, vencimentos, interações medicamentosas |
| Gestão de Pacientes | Cadastro Detalhado | Registrar dados pessoais, contato, operadora, endereço de entrega, protocolos medicamentosos |
| Gestão de Pacientes | Prontuário Eletrônico | Documentar atendimentos farmacêuticos, histórico de dispensação, controle de remessas futuras |
| Gestão de Pacientes | Análise de Interações | Verificar e alertar sobre interações medicamentosas entre medicamentos do paciente |
| Gestão de Medicamentos | Cadastro CMED | Registrar medicamentos seguindo padrão CMED, incluir dados técnicos e regulatórios |
| Gestão de Medicamentos | Controle de Estoque | Monitorar disponibilidade, validade, lotes de medicamentos |
| Gestão de Operadoras | Cadastro Completo | Registrar dados da operadora, contatos-chave, observações, termos contratuais |
| Gestão de Fornecedores | Cadastro Abrangente | Registrar fornecedores, contatos, lista de medicamentos, histórico de cotações |
| Gestão de Fornecedores | Cotações | Gerenciar solicitações de cotação, comparar preços, histórico de negociações |
| Fluxo Kanban | Gestão de Processos | Visualizar e gerenciar etapas: contato → cotação → compra → dispensação → envio → recebimento |
| Relatórios | Dispensação | Gerar relatórios detalhados de medicamentos dispensados por período, paciente, operadora |
| Relatórios | Análise Financeira | Apresentar valores de compra vs. negociado, margem por medicamento, insights de custos |
| Configurações | Parâmetros Sistema | Configurar alertas automáticos, integrações, regras de negócio |

## 3. Processo Principal

### Fluxo do Farmacêutico
1. Receber solicitação de medicamento do paciente
2. Verificar cadastro do paciente e atualizar dados se necessário
3. Analisar prescrição e verificar interações medicamentosas
4. Solicitar cotações aos fornecedores
5. Negociar com operadora de saúde
6. Processar compra do medicamento
7. Realizar dispensação e orientação farmacêutica
8. Coordenar envio e acompanhar entrega
9. Registrar recebimento e feedback do paciente

### Fluxo do Administrador
1. Monitorar indicadores gerais no dashboard
2. Analisar relatórios financeiros e de dispensação
3. Gerenciar cadastros de operadoras e fornecedores
4. Configurar alertas e parâmetros do sistema
5. Supervisionar fluxo Kanban e identificar gargalos

```mermaid
graph TD
    A[Dashboard Principal] --> B[Gestão de Pacientes]
    A --> C[Fluxo Kanban]
    A --> D[Relatórios]
    B --> E[Prontuário Eletrônico]
    B --> F[Análise de Interações]
    C --> G[Cotação]
    C --> H[Dispensação]
    G --> I[Gestão de Fornecedores]
    H --> J[Gestão de Medicamentos]
    D --> K[Análise Financeira]
    A --> L[Gestão de Operadoras]
    L --> M[Configurações]
```

## 4. Design da Interface do Usuário

### 4.1 Estilo de Design

- **Cores Primárias**: Azul médico (#2563EB), Verde saúde (#059669)
- **Cores Secundárias**: Cinza neutro (#6B7280), Branco (#FFFFFF)
- **Estilo de Botões**: Arredondados com sombra sutil, efeito hover
- **Fonte**: Inter ou similar, tamanhos 14px (corpo), 16px (títulos), 12px (legendas)
- **Layout**: Design baseado em cards, navegação lateral fixa, breadcrumbs
- **Ícones**: Estilo outline, relacionados à área médica e farmacêutica

### 4.2 Visão Geral do Design das Páginas

| Nome da Página | Nome do Módulo | Elementos da UI |
|----------------|----------------|----------------|
| Dashboard Principal | Indicadores Gerais | Cards com métricas, gráficos de linha/barra, cores de status (verde/amarelo/vermelho) |
| Dashboard Principal | Alertas | Lista de notificações com ícones de prioridade, badges coloridos |
| Gestão de Pacientes | Cadastro | Formulário em abas, campos obrigatórios destacados, validação em tempo real |
| Gestão de Pacientes | Prontuário | Timeline de atendimentos, tabela de dispensações, botões de ação rápida |
| Fluxo Kanban | Processos | Colunas visuais estilo Trello, cards arrastáveis, indicadores de tempo |
| Relatórios | Análises | Filtros avançados, gráficos interativos, botões de exportação (PDF/Excel) |
| Gestão de Medicamentos | Cadastro CMED | Busca integrada CMED, campos auto-preenchidos, validação de dados |

### 4.3 Responsividade

Plataforma desktop-first com adaptação para tablets. Interface otimizada para uso em computadores pelos farmacêuticos, com versão simplificada para tablets durante atendimento móvel.