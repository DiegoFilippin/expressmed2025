import { supabase } from '../lib/supabase'
import type { ProcessoKanban } from '../lib/supabase'

export class KanbanService {
  static async getAll(): Promise<ProcessoKanban[]> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar processos kanban:', error)
      throw new Error('Erro ao buscar processos kanban')
    }
    
    return data || []
  }

  static async getById(id: string): Promise<ProcessoKanban | null> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Erro ao buscar processo kanban:', error)
      return null
    }
    
    return data
  }

  static async getByStatus(status: ProcessoKanban['status']): Promise<ProcessoKanban[]> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .eq('status', status)
      .order('prioridade', { ascending: false })
      .order('data_inicio', { ascending: true })
    
    if (error) {
      console.error('Erro ao buscar processos por status:', error)
      throw new Error('Erro ao buscar processos por status')
    }
    
    return data || []
  }

  static async create(processo: Omit<ProcessoKanban, 'id' | 'created_at' | 'updated_at' | 'paciente' | 'medicamento'>): Promise<ProcessoKanban> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .insert([processo])
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao criar processo kanban:', error)
      throw new Error('Erro ao criar processo kanban')
    }
    
    return data
  }

  static async updateStatus(id: string, status: ProcessoKanban['status'], observacoes?: string): Promise<ProcessoKanban> {
    const updateData: any = { status }
    
    if (observacoes) {
      updateData.observacoes = observacoes
    }
    
    // Se o status for 'recebimento', marcar como concluído
    if (status === 'recebimento') {
      updateData.data_conclusao = new Date().toISOString()
    }
    
    const { data, error } = await supabase
      .from('processos_kanban')
      .update(updateData)
      .eq('id', id)
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao atualizar status do processo:', error)
      throw new Error('Erro ao atualizar status do processo')
    }
    
    return data
  }

  static async updatePrioridade(id: string, prioridade: ProcessoKanban['prioridade']): Promise<ProcessoKanban> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .update({ prioridade })
      .eq('id', id)
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao atualizar prioridade do processo:', error)
      throw new Error('Erro ao atualizar prioridade do processo')
    }
    
    return data
  }

  static async update(id: string, processo: Partial<Omit<ProcessoKanban, 'paciente' | 'medicamento'>>): Promise<ProcessoKanban> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .update(processo)
      .eq('id', id)
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .single()
    
    if (error) {
      console.error('Erro ao atualizar processo kanban:', error)
      throw new Error('Erro ao atualizar processo kanban')
    }
    
    return data
  }

  static async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('processos_kanban')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar processo kanban:', error)
      throw new Error('Erro ao deletar processo kanban')
    }
  }

  static async getByPrioridade(prioridade: ProcessoKanban['prioridade']): Promise<ProcessoKanban[]> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .eq('prioridade', prioridade)
      .order('data_inicio', { ascending: true })
    
    if (error) {
      console.error('Erro ao buscar processos por prioridade:', error)
      throw new Error('Erro ao buscar processos por prioridade')
    }
    
    return data || []
  }

  static async getProcessosAtivos(): Promise<ProcessoKanban[]> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .is('data_conclusao', null)
      .order('prioridade', { ascending: false })
      .order('data_inicio', { ascending: true })
    
    if (error) {
      console.error('Erro ao buscar processos ativos:', error)
      throw new Error('Erro ao buscar processos ativos')
    }
    
    return data || []
  }

  static async getProcessosConcluidos(): Promise<ProcessoKanban[]> {
    const { data, error } = await supabase
      .from('processos_kanban')
      .select(`
        *,
        paciente:pacientes(*),
        medicamento:medicamentos(*)
      `)
      .not('data_conclusao', 'is', null)
      .order('data_conclusao', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar processos concluídos:', error)
      throw new Error('Erro ao buscar processos concluídos')
    }
    
    return data || []
  }

  static async getKanbanBoard(): Promise<{
    contato: ProcessoKanban[]
    cotacao: ProcessoKanban[]
    compra: ProcessoKanban[]
    dispensacao: ProcessoKanban[]
    envio: ProcessoKanban[]
    recebimento: ProcessoKanban[]
  }> {
    const processos = await this.getProcessosAtivos()
    
    return {
      contato: processos.filter(p => p.status === 'contato'),
      cotacao: processos.filter(p => p.status === 'cotacao'),
      compra: processos.filter(p => p.status === 'compra'),
      dispensacao: processos.filter(p => p.status === 'dispensacao'),
      envio: processos.filter(p => p.status === 'envio'),
      recebimento: processos.filter(p => p.status === 'recebimento')
    }
  }
}