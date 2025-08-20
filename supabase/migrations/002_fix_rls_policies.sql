-- Corrigir políticas RLS com nomes corretos das colunas

-- Remover políticas incorretas
DROP POLICY IF EXISTS "operadoras_select_policy" ON operadoras;
DROP POLICY IF EXISTS "operadoras_insert_policy" ON operadoras;
DROP POLICY IF EXISTS "operadoras_update_policy" ON operadoras;
DROP POLICY IF EXISTS "operadoras_delete_policy" ON operadoras;

DROP POLICY IF EXISTS "fornecedores_select_policy" ON fornecedores;
DROP POLICY IF EXISTS "fornecedores_insert_policy" ON fornecedores;
DROP POLICY IF EXISTS "fornecedores_update_policy" ON fornecedores;
DROP POLICY IF EXISTS "fornecedores_delete_policy" ON fornecedores;

DROP POLICY IF EXISTS "medicamentos_select_policy" ON medicamentos;
DROP POLICY IF EXISTS "medicamentos_insert_policy" ON medicamentos;
DROP POLICY IF EXISTS "medicamentos_update_policy" ON medicamentos;
DROP POLICY IF EXISTS "medicamentos_delete_policy" ON medicamentos;

-- Criar políticas corretas para operadoras
CREATE POLICY "operadoras_select_policy" ON operadoras
    FOR SELECT USING (status = 'ativo');

CREATE POLICY "operadoras_insert_policy" ON operadoras
    FOR INSERT WITH CHECK (true);

CREATE POLICY "operadoras_update_policy" ON operadoras
    FOR UPDATE USING (true);

CREATE POLICY "operadoras_delete_policy" ON operadoras
    FOR DELETE USING (status = 'inativo');

-- Criar políticas corretas para fornecedores
CREATE POLICY "fornecedores_select_policy" ON fornecedores
    FOR SELECT USING (status = 'ativo');

CREATE POLICY "fornecedores_insert_policy" ON fornecedores
    FOR INSERT WITH CHECK (true);

CREATE POLICY "fornecedores_update_policy" ON fornecedores
    FOR UPDATE USING (true);

CREATE POLICY "fornecedores_delete_policy" ON fornecedores
    FOR DELETE USING (status = 'inativo');

-- Criar políticas corretas para medicamentos
CREATE POLICY "medicamentos_select_policy" ON medicamentos
    FOR SELECT USING (status = 'ativo');

CREATE POLICY "medicamentos_insert_policy" ON medicamentos
    FOR INSERT WITH CHECK (true);

CREATE POLICY "medicamentos_update_policy" ON medicamentos
    FOR UPDATE USING (true);

CREATE POLICY "medicamentos_delete_policy" ON medicamentos
    FOR DELETE USING (status = 'inativo');

-- Políticas para pacientes
CREATE POLICY "pacientes_select_policy" ON pacientes
    FOR SELECT USING (status = 'ativo');

CREATE POLICY "pacientes_insert_policy" ON pacientes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "pacientes_update_policy" ON pacientes
    FOR UPDATE USING (true);

CREATE POLICY "pacientes_delete_policy" ON pacientes
    FOR DELETE USING (status = 'inativo');

-- Políticas para contratos
CREATE POLICY "contratos_select_policy" ON contratos
    FOR SELECT USING (status = 'ativo');

CREATE POLICY "contratos_insert_policy" ON contratos
    FOR INSERT WITH CHECK (true);

CREATE POLICY "contratos_update_policy" ON contratos
    FOR UPDATE USING (true);

CREATE POLICY "contratos_delete_policy" ON contratos
    FOR DELETE USING (status = 'inativo');

-- Políticas para cotações
CREATE POLICY "cotacoes_select_policy" ON cotacoes
    FOR SELECT USING (true);

CREATE POLICY "cotacoes_insert_policy" ON cotacoes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "cotacoes_update_policy" ON cotacoes
    FOR UPDATE USING (true);

CREATE POLICY "cotacoes_delete_policy" ON cotacoes
    FOR DELETE USING (true);

-- Políticas para dispensações
CREATE POLICY "dispensacoes_select_policy" ON dispensacoes
    FOR SELECT USING (true);

CREATE POLICY "dispensacoes_insert_policy" ON dispensacoes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "dispensacoes_update_policy" ON dispensacoes
    FOR UPDATE USING (true);

CREATE POLICY "dispensacoes_delete_policy" ON dispensacoes
    FOR DELETE USING (true);

-- Políticas para processos kanban
CREATE POLICY "processos_kanban_select_policy" ON processos_kanban
    FOR SELECT USING (true);

CREATE POLICY "processos_kanban_insert_policy" ON processos_kanban
    FOR INSERT WITH CHECK (true);

CREATE POLICY "processos_kanban_update_policy" ON processos_kanban
    FOR UPDATE USING (true);

CREATE POLICY "processos_kanban_delete_policy" ON processos_kanban
    FOR DELETE USING (true);

-- Conceder permissões para roles anon e authenticated
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated;