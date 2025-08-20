import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Operadora {
  id: string
  nome: string
  cnpj: string
  contato_nome?: string
  contato_email?: string
  contato_telefone?: string
  endereco?: string
  registro_ans?: string
  ativa: boolean
  created_at: string
  updated_at: string
}

export interface Fornecedor {
  id: string
  nome: string
  cnpj: string
  contato_nome?: string
  contato_email?: string
  contato_telefone?: string
  endereco?: string
  ativo: boolean
  created_at: string
  updated_at: string
}

export interface Medicamento {
  id: string
  codigo_cmed: string
  nome: string
  principio_ativo: string
  concentracao?: string
  forma_farmaceutica?: string
  apresentacao?: string
  laboratorio?: string
  preco_maximo?: number
  controlado: boolean
  ativo: boolean
  created_at: string
  updated_at: string
}

export interface Paciente {
  id: string
  nome: string
  cpf: string
  data_nascimento: string
  telefone?: string
  email?: string
  endereco?: string
  operadora_id?: string
  numero_carteirinha?: string
  observacoes?: string
  status: string
  created_at: string
  updated_at: string
  operadora?: Operadora
}

export interface Contrato {
  id: string
  operadora_id: string
  medicamento_id: string
  preco_negociado: number
  data_inicio: Date
  data_fim?: Date
  ativo: boolean
  created_at: string
  updated_at: string
  operadora?: Operadora
  medicamento?: Medicamento
}

export interface Cotacao {
  id: string
  fornecedor_id: string
  medicamento_id: string
  preco_unitario: number
  quantidade_minima?: number
  prazo_entrega?: number
  validade_cotacao: Date
  observacoes?: string
  ativa: boolean
  created_at: string
  updated_at: string
  fornecedor?: Fornecedor
  medicamento?: Medicamento
}

export interface Dispensacao {
  id: string
  paciente_id: string
  medicamento_id: string
  quantidade: number
  data_dispensacao: Date
  preco_unitario: number
  valor_total: number
  operadora_id?: string
  numero_autorizacao?: string
  observacoes?: string
  created_at: string
  updated_at: string
  paciente?: Paciente
  medicamento?: Medicamento
  operadora?: Operadora
}

export interface ProcessoKanban {
  id: string
  paciente_id: string
  medicamento_id: string
  status: 'contato' | 'cotacao' | 'compra' | 'dispensacao' | 'envio' | 'recebimento'
  data_inicio: Date
  data_conclusao?: Date
  observacoes?: string
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  responsavel?: string
  created_at: string
  updated_at: string
  paciente?: Paciente
  medicamento?: Medicamento
}