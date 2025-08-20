-- Verificar permissões atuais
SELECT grantee, table_name, privilege_type 
FROM information_schema.role_table_grants 
WHERE table_schema = 'public' 
AND grantee IN ('anon', 'authenticated') 
ORDER BY table_name, grantee;

-- Conceder permissões para o role 'anon' (usuários não autenticados)
-- Permitir apenas leitura para dados públicos
GRANT SELECT ON operadoras TO anon;
GRANT SELECT ON medicamentos TO anon;
GRANT SELECT ON fornecedores TO anon;

-- Conceder permissões completas para o role 'authenticated' (usuários autenticados)
GRANT ALL PRIVILEGES ON operadoras TO authenticated;
GRANT ALL PRIVILEGES ON fornecedores TO authenticated;
GRANT ALL PRIVILEGES ON medicamentos TO authenticated;
GRANT ALL PRIVILEGES ON pacientes TO authenticated;
GRANT ALL PRIVILEGES ON contratos TO authenticated;
GRANT ALL PRIVILEGES ON cotacoes TO authenticated;
GRANT ALL PRIVILEGES ON dispensacoes TO authenticated;
GRANT ALL PRIVILEGES ON processos_kanban TO authenticated;

-- Políticas RLS mais específicas para pacientes (dados sensíveis)
CREATE POLICY "Usuários autenticados podem ver todos os pacientes" ON pacientes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir pacientes" ON pacientes
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar pacientes" ON pacientes
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar pacientes" ON pacientes
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para dispensações (dados críticos)
CREATE POLICY "Usuários autenticados podem ver todas as dispensações" ON dispensacoes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir dispensações" ON dispensacoes
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar dispensações" ON dispensacoes
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar dispensações" ON dispensacoes
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para processos kanban
CREATE POLICY "Usuários autenticados podem ver todos os processos" ON processos_kanban
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir processos" ON processos_kanban
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar processos" ON processos_kanban
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar processos" ON processos_kanban
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para contratos
CREATE POLICY "Usuários autenticados podem ver todos os contratos" ON contratos
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir contratos" ON contratos
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar contratos" ON contratos
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar contratos" ON contratos
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para cotações
CREATE POLICY "Usuários autenticados podem ver todas as cotações" ON cotacoes
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir cotações" ON cotacoes
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar cotações" ON cotacoes
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar cotações" ON cotacoes
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para operadoras (dados públicos com restrições de modificação)
CREATE POLICY "Todos podem ver operadoras ativas" ON operadoras
  FOR SELECT USING (ativa = true OR auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir operadoras" ON operadoras
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar operadoras" ON operadoras
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar operadoras" ON operadoras
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para fornecedores
CREATE POLICY "Todos podem ver fornecedores ativos" ON fornecedores
  FOR SELECT USING (ativo = true OR auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir fornecedores" ON fornecedores
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar fornecedores" ON fornecedores
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar fornecedores" ON fornecedores
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas RLS para medicamentos (dados públicos)
CREATE POLICY "Todos podem ver medicamentos ativos" ON medicamentos
  FOR SELECT USING (ativo = true OR auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem inserir medicamentos" ON medicamentos
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem atualizar medicamentos" ON medicamentos
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Usuários autenticados podem deletar medicamentos" ON medicamentos
  FOR DELETE USING (auth.role() = 'authenticated');