// Script para criar usuário administrador inicial
// Execute com: node scripts/create-admin-user.js

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Variáveis de ambiente VITE_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são obrigatórias');
  process.exit(1);
}

// Criar cliente Supabase com service role key
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdminUser() {
  try {
    console.log('🔄 Criando usuário administrador inicial...');
    
    // Verificar se o usuário já existe
    const { data: existingUser, error: checkError } = await supabase.auth.admin.listUsers();
    
    if (checkError) {
      console.error('❌ Erro ao verificar usuários existentes:', checkError.message);
      return;
    }
    
    const adminExists = existingUser.users.find(user => user.email === 'admin@expressmed.com');
    
    if (adminExists) {
      console.log('✅ Usuário administrador já existe!');
      console.log('📧 Email: admin@expressmed.com');
      console.log('🔑 Senha: ExpressMed2024!');
      return;
    }
    
    // Criar usuário administrador
    const { data, error } = await supabase.auth.admin.createUser({
      email: 'admin@expressmed.com',
      password: 'ExpressMed2024!',
      email_confirm: true,
      user_metadata: {
        name: 'Administrador',
        role: 'admin'
      }
    });
    
    if (error) {
      console.error('❌ Erro ao criar usuário administrador:', error.message);
      return;
    }
    
    console.log('✅ Usuário administrador criado com sucesso!');
    console.log('📧 Email: admin@expressmed.com');
    console.log('🔑 Senha: ExpressMed2024!');
    console.log('👤 ID do usuário:', data.user.id);
    console.log('');
    console.log('🚀 Agora você pode fazer login na plataforma ExpressMed!');
    
  } catch (error) {
    console.error('❌ Erro inesperado:', error.message);
  }
}

// Executar função
createAdminUser();