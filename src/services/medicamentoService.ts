import { supabase } from '../lib/supabase'
import type { Medicamento } from '../lib/supabase'

export class MedicamentoService {
  static async getAll(): Promise<Medicamento[]> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar medicamentos:', error)
      throw new Error('Erro ao buscar medicamentos')
    }
    
    return data || []
  }

  static async getById(id: string): Promise<Medicamento | null> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Erro ao buscar medicamento:', error)
      return null
    }
    
    return data
  }

  static async getByCmed(codigoCmed: string): Promise<Medicamento | null> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .eq('codigo_cmed', codigoCmed)
      .single()
    
    if (error) {
      if (error.code === 'PGRST116') {
        return null // Nenhum resultado encontrado
      }
      console.error('Erro ao buscar medicamento por CMED:', error)
      throw new Error('Erro ao buscar medicamento por CMED')
    }
    
    return data
  }

  static async create(medicamento: Omit<Medicamento, 'id' | 'created_at' | 'updated_at'>): Promise<Medicamento> {
    const { data, error } = await supabase
      .from('medicamentos')
      .insert([medicamento])
      .select()
      .single()
    
    if (error) {
      console.error('Erro ao criar medicamento:', error)
      throw new Error('Erro ao criar medicamento')
    }
    
    return data
  }

  static async update(id: string, medicamento: Partial<Medicamento>): Promise<Medicamento> {
    const { data, error } = await supabase
      .from('medicamentos')
      .update(medicamento)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Erro ao atualizar medicamento:', error)
      throw new Error('Erro ao atualizar medicamento')
    }
    
    return data
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('medicamentos')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar medicamento:', error)
      throw new Error('Erro ao deletar medicamento')
    }
  }

  static async getActive(): Promise<Medicamento[]> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .eq('ativo', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar medicamentos ativos:', error)
      throw new Error('Erro ao buscar medicamentos ativos')
    }
    
    return data || []
  }

  static async getControlados(): Promise<Medicamento[]> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .eq('controlado', true)
      .eq('ativo', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar medicamentos controlados:', error)
      throw new Error('Erro ao buscar medicamentos controlados')
    }
    
    return data || []
  }

  static async searchByName(nome: string): Promise<Medicamento[]> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .ilike('nome', `%${nome}%`)
      .eq('ativo', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar medicamentos por nome:', error)
      throw new Error('Erro ao buscar medicamentos por nome')
    }
    
    return data || []
  }

  static async searchByPrincipioAtivo(principioAtivo: string): Promise<Medicamento[]> {
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .ilike('principio_ativo', `%${principioAtivo}%`)
      .eq('ativo', true)
      .order('nome')
    
    if (error) {
      console.error('Erro ao buscar medicamentos por princípio ativo:', error)
      throw new Error('Erro ao buscar medicamentos por princípio ativo')
    }
    
    return data || []
  }

  // Integração com API CMED (simulada)
  static async syncWithCmed(codigoCmed: string): Promise<Medicamento | null> {
    try {
      // Simular chamada para API CMED
      // Em produção, seria uma chamada real para a API do governo
      const cmedData = await this.fetchFromCmedAPI(codigoCmed)
      
      if (!cmedData) {
        return null
      }

      // Verificar se já existe no banco
      const existingMed = await this.getByCmed(codigoCmed)
      
      if (existingMed) {
        // Atualizar dados existentes
        return await this.update(existingMed.id, {
          nome: cmedData.nome,
          principio_ativo: cmedData.principio_ativo,
          concentracao: cmedData.concentracao,
          forma_farmaceutica: cmedData.forma_farmaceutica,
          apresentacao: cmedData.apresentacao,
          laboratorio: cmedData.laboratorio,
          preco_maximo: cmedData.preco_maximo
        })
      } else {
        // Criar novo medicamento
        return await this.create({
          codigo_cmed: codigoCmed,
          nome: cmedData.nome,
          principio_ativo: cmedData.principio_ativo,
          concentracao: cmedData.concentracao,
          forma_farmaceutica: cmedData.forma_farmaceutica,
          apresentacao: cmedData.apresentacao,
          laboratorio: cmedData.laboratorio,
          preco_maximo: cmedData.preco_maximo,
          controlado: cmedData.controlado || false,
          ativo: true
        })
      }
    } catch (error) {
      console.error('Erro ao sincronizar com CMED:', error)
      throw new Error('Erro ao sincronizar com CMED')
    }
  }

  private static async fetchFromCmedAPI(codigoCmed: string): Promise<any> {
    // Simulação de dados CMED - em produção seria uma chamada real
    const mockCmedData = {
      '90123456': {
        nome: 'ADALIMUMAB 40MG/0,8ML SERINGA PREENCHIDA',
        principio_ativo: 'ADALIMUMAB',
        concentracao: '40MG/0,8ML',
        forma_farmaceutica: 'SOLUÇÃO INJETÁVEL',
        apresentacao: 'SERINGA PREENCHIDA',
        laboratorio: 'ABBVIE FARMACÊUTICA LTDA',
        preco_maximo: 2850.50,
        controlado: false
      },
      '90234567': {
        nome: 'RITUXIMABE 500MG/50ML FRASCO-AMPOLA',
        principio_ativo: 'RITUXIMABE',
        concentracao: '500MG/50ML',
        forma_farmaceutica: 'SOLUÇÃO PARA INFUSÃO',
        apresentacao: 'FRASCO-AMPOLA',
        laboratorio: 'ROCHE BRASIL LTDA',
        preco_maximo: 4200.75,
        controlado: false
      }
    }

    return mockCmedData[codigoCmed] || null
  }
}