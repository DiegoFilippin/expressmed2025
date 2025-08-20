import { supabase } from '../lib/supabase'
import type { Operadora } from '../lib/supabase'

export class OperadoraService {
  static async getAll(): Promise<Operadora[]> {
    const { data, error } = await supabase
      .from('operadoras')
      .select('*')
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar operadoras:', error)
      throw new Error('Erro ao buscar operadoras')
    }
    
    return data || []
  }

  static async getById(id: string): Promise<Operadora | null> {
    const { data, error } = await supabase
      .from('operadoras')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Erro ao buscar operadora:', error)
      return null
    }
    
    return data
  }

  static async create(operadora: Omit<Operadora, 'id' | 'created_at' | 'updated_at'>): Promise<Operadora> {
    const { data, error } = await supabase
      .from('operadoras')
      .insert([operadora])
      .select()
      .single()
    
    if (error) {
      console.error('Erro ao criar operadora:', error)
      throw new Error('Erro ao criar operadora')
    }
    
    return data
  }

  static async update(id: string, operadora: Partial<Operadora>): Promise<Operadora> {
    const { data, error } = await supabase
      .from('operadoras')
      .update(operadora)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Erro ao atualizar operadora:', error)
      throw new Error('Erro ao atualizar operadora')
    }
    
    return data
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('operadoras')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar operadora:', error)
      throw new Error('Erro ao deletar operadora')
    }
  }

  static async getActive(): Promise<Operadora[]> {
    const { data, error } = await supabase
      .from('operadoras')
      .select('*')
      .eq('ativa', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar operadoras ativas:', error)
      throw new Error('Erro ao buscar operadoras ativas')
    }
    
    return data || []
  }
}