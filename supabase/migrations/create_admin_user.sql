-- Criar usuário administrador inicial usando função de signup
-- Este script deve ser executado apenas uma vez para criar o primeiro acesso

-- Usar a função auth.signup para criar o usuário administrador
SELECT auth.signup(
  'admin@expressmed.com',
  'ExpressMed2024!',
  '{}',
  '{"name": "Administrador", "role": "admin"}'
);

-- Comentário: Credenciais de primeiro acesso
-- Email: admin@expressmed.com
-- Senha: ExpressMed2024!
-- Após o primeiro login, recomenda-se alterar a senha