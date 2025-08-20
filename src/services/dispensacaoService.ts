import { supabase } from '../lib/supabase'
import type { Dispensacao } from '../lib/supabase'

export class DispensacaoService {
  static async getAll(): Promise<Dispensacao[]> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .order('data_dispensacao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar dispensações:', error)
      throw new Error('Erro ao buscar dispensações')
    }
    
    return data || []
  }

  static async getById(id: string): Promise<Dispensacao | null> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Erro ao buscar dispensação:', error)
      return null
    }
    
    return data
  }

  static async create(dispensacao: Omit<Dispensacao, 'id' | 'created_at' | 'updated_at' | 'paciente' | 'medicamento' | 'operadora'>): Promise<Dispensacao> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .insert([dispensacao])
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao criar dispensação:', error)
      throw new Error('Erro ao criar dispensação')
    }
    
    return data
  }

  static async update(id: string, dispensacao: Partial<Omit<Dispensacao, 'paciente' | 'medicamento' | 'operadora'>>): Promise<Dispensacao> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .update(dispensacao)
      .eq('id', id)
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao atualizar dispensação:', error)
      throw new Error('Erro ao atualizar dispensação')
    }
    
    return data
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('dispensacoes')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar dispensação:', error)
      throw new Error('Erro ao deletar dispensação')
    }
  }

  static async getByPaciente(pacienteId: string): Promise<Dispensacao[]> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .eq('paciente_id', pacienteId)
      .order('data_dispensacao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar dispensações do paciente:', error)
      throw new Error('Erro ao buscar dispensações do paciente')
    }
    
    return data || []
  }

  static async getByMedicamento(medicamentoId: string): Promise<Dispensacao[]> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .eq('medicamento_id', medicamentoId)
      .order('data_dispensacao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar dispensações do medicamento:', error)
      throw new Error('Erro ao buscar dispensações do medicamento')
    }
    
    return data || []
  }

  static async getByPeriodo(dataInicio: Date, dataFim: Date): Promise<Dispensacao[]> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .gte('data_dispensacao', dataInicio.toISOString())
      .lte('data_dispensacao', dataFim.toISOString())
      .order('data_dispensacao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar dispensações por período:', error)
      throw new Error('Erro ao buscar dispensações por período')
    }
    
    return data || []
  }

  static async getByOperadora(operadoraId: string): Promise<Dispensacao[]> {
    const { data, error } = await supabase
      .from('dispensacoes')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*),
        operadora:operadoras(*)
      `)
      .eq('operadora_id', operadoraId)
      .order('data_dispensacao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar dispensações da operadora:', error)
      throw new Error('Erro ao buscar dispensações da operadora')
    }
    
    return data || []
  }

  static async getRelatorioFinanceiro(dataInicio: Date, dataFim: Date): Promise<{
    totalDispensacoes: number
    valorTotal: number
    quantidadeTotal: number
    medicamentosMaisDispensados: Array<{
      medicamento: string
      quantidade: number
      valor: number
    }>
    operadorasRanking: Array<{
      operadora: string
      quantidade: number
      valor: number
    }>
  }> {
    const dispensacoes = await this.getByPeriodo(dataInicio, dataFim)
    
    const totalDispensacoes = dispensacoes.length
    const valorTotal = dispensacoes.reduce((sum, d) => sum + d.valor_total, 0)
    const quantidadeTotal = dispensacoes.reduce((sum, d) => sum + d.quantidade, 0)
    
    // Medicamentos mais dispensados
    const medicamentosMap = new Map()
    dispensacoes.forEach(d => {
      const key = d.medicamento?.nome || 'Desconhecido'
      if (medicamentosMap.has(key)) {
        const existing = medicamentosMap.get(key)
        medicamentosMap.set(key, {
          medicamento: key,
          quantidade: existing.quantidade + d.quantidade,
          valor: existing.valor + d.valor_total
        })
      } else {
        medicamentosMap.set(key, {
          medicamento: key,
          quantidade: d.quantidade,
          valor: d.valor_total
        })
      }
    })
    
    const medicamentosMaisDispensados = Array.from(medicamentosMap.values())
      .sort((a, b) => b.quantidade - a.quantidade)
      .slice(0, 10)
    
    // Ranking de operadoras
    const operadorasMap = new Map()
    dispensacoes.forEach(d => {
      const key = d.operadora?.nome || 'Particular'
      if (operadorasMap.has(key)) {
        const existing = operadorasMap.get(key)
        operadorasMap.set(key, {
          operadora: key,
          quantidade: existing.quantidade + d.quantidade,
          valor: existing.valor + d.valor_total
        })
      } else {
        operadorasMap.set(key, {
          operadora: key,
          quantidade: d.quantidade,
          valor: d.valor_total
        })
      }
    })
    
    const operadorasRanking = Array.from(operadorasMap.values())
      .sort((a, b) => b.valor - a.valor)
    
    return {
      totalDispensacoes,
      valorTotal,
      quantidadeTotal,
      medicamentosMaisDispensados,
      operadorasRanking
    }
  }
}