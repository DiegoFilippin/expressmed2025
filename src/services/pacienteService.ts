import { supabase } from '../lib/supabase'
import type { Paciente } from '../lib/supabase'

export class PacienteService {
  static async getAll(): Promise<Paciente[]> {
    const { data, error } = await supabase
      .from('pacientes')
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar pacientes:', error)
      throw new Error('Erro ao buscar pacientes')
    }
    
    return data || []
  }

  static async getById(id: string): Promise<Paciente | null> {
    const { data, error } = await supabase
      .from('pacientes')
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Erro ao buscar paciente:', error)
      return null
    }
    
    return data
  }

  static async create(paciente: Omit<Paciente, 'id' | 'created_at' | 'updated_at' | 'operadora'>): Promise<Paciente> {
    const { data, error } = await supabase
      .from('pacientes')
      .insert([paciente])
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao criar paciente:', error)
      throw new Error('Erro ao criar paciente')
    }
    
    return data
  }

  static async update(id: string, paciente: Partial<Omit<Paciente, 'operadora'>>): Promise<Paciente> {
    const { data, error } = await supabase
      .from('pacientes')
      .update(paciente)
      .eq('id', id)
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao atualizar paciente:', error)
      throw new Error('Erro ao atualizar paciente')
    }
    
    return data
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('pacientes')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar paciente:', error)
      throw new Error('Erro ao deletar paciente')
    }
  }

  static async getActive(): Promise<Paciente[]> {
    const { data, error } = await supabase
      .from('pacientes')
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .eq('ativo', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar pacientes ativos:', error)
      throw new Error('Erro ao buscar pacientes ativos')
    }
    
    return data || []
  }

  static async searchByCpf(cpf: string): Promise<Paciente | null> {
    const { data, error } = await supabase
      .from('pacientes')
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .eq('cpf', cpf)
      .single()
    
    if (error) {
      if (error.code === 'PGRST116') {
        return null // Nenhum resultado encontrado
      }
      console.error('Erro ao buscar paciente por CPF:', error)
      throw new Error('Erro ao buscar paciente por CPF')
    }
    
    return data
  }

  static async searchByName(nome: string): Promise<Paciente[]> {
    const { data, error } = await supabase
      .from('pacientes')
      .select(`
        *,
        operadora:operadoras(*)
      `)
      .ilike('nome', `%${nome}%`)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar pacientes por nome:', error)
      throw new Error('Erro ao buscar pacientes por nome')
    }
    
    return data || []
  }
}